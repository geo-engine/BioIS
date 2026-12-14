import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  resource,
  ResourceRef,
  Signal,
} from '@angular/core';
import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs/operators';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../user.service';
import {
  InlineOrRefData,
  Link as LinkValue,
  ProcessesApi,
  QualifiedInputValue,
  Schema,
} from '@geoengine/biois';
import { CommonModule } from '@angular/common';
import { ColorBreakpoint, NumberIndicatorComponent } from './number-indicator.component';
import { processName } from '../util/processes';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { LongTextComponent } from '../util/long-text.component';
import { PageTitleComponent } from '../navigation/page-title.component';
import {
  Column,
  tableColumnInfoFromValue,
  DataResourceTableComponent,
} from './data-resource-table.component';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrl: './result.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    DataResourceTableComponent,
    LongTextComponent,
    MatButtonModule,
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatTableModule,
    NumberIndicatorComponent,
    PageTitleComponent,
  ],
})
export class ResultComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly userService = inject(UserService);

  readonly resultId: Signal<string | undefined>;

  readonly result: ResourceRef<Record<string, InlineOrRefData>> = resource({
    params: () => ({
      resultId: this.resultId(),
    }),
    defaultValue: {},
    loader: async ({ params }) => {
      const api = new ProcessesApi(this.userService.apiConfiguration());
      if (!params.resultId) return {};

      const result = await api.results(params.resultId);

      if (result instanceof Blob) {
        throw new Error('Expected document output but received HttpFile');
      }

      return result;
    },
  });

  readonly fieldName = processName;
  readonly ResultType = ResultType;

  readonly results = computed(() => {
    const result = this.result.value();
    if (!result) return [];

    return Object.entries(result)
      .sort(([leftKey], [rightKey]) => leftKey.localeCompare(rightKey)) // TODO: get order from process description when available
      .map(([key, rawValue]) => {
        const value = fixDataValue(rawValue) as unknown;
        const innerValue = value instanceof QualifiedInputValue ? (value.value as unknown) : value;
        const type = this.typeOfValue(value);
        // only a data resource names and describes itself
        const isTable = type === ResultType.JsonTable;
        return {
          key,
          title: (isTable ? dataResourceTitle(innerValue) : undefined) ?? this.fieldName(key),
          description: isTable ? dataResourceDescription(innerValue) : undefined,
          value: innerValue,
          type,
        };
      });
  });

  readonly colspan = toSignal(
    this.breakpointObserver
      .observe(Breakpoints.Handset)
      .pipe(map(({ matches }) => (matches ? 2 : 1))),
  );

  readonly ndviColorMap: Array<ColorBreakpoint> = [
    { min: -1, max: 0, color: '#8B4513' }, // Barren ground/cities - brown
    { min: 0, max: 0.1, color: '#A0522D' }, // Very little vegetation - saddle brown
    { min: 0.1, max: 0.3, color: '#DAA520' }, // Sparse vegetation - goldenrod
    { min: 0.3, max: 0.6, color: '#9ACD32' }, // Moderate vegetation - yellow-green
    { min: 0.6, max: 0.9, color: '#32CD32' }, // Healthy crops - lime green
    { min: 0.9, max: 1, color: '#008000' }, // Dense vegetation - dark green
  ];

  constructor() {
    this.resultId = toSignal(
      this.activatedRoute.params.pipe(
        map((params) => ('resultId' in params ? (params['resultId'] as string) : undefined)),
      ),
    );
  }

  asNumber(value: unknown): number {
    return value as number;
  }

  asArray(value: unknown): Array<unknown> {
    return value as Array<unknown>;
  }

  protected typeOfValue(value: InlineOrRefData): ResultType {
    if (value instanceof QualifiedInputValue) {
      if (value.mediaType === 'text/plain; spectral=ndvi') return ResultType.Ndvi;
      if (value.mediaType === 'application/json') return ResultType.Json;
      if (value.mediaType === 'application/vnd.dataresource+json') return ResultType.JsonTable;

      // TODO: special handling for…
      // … Input references
      // … Errors
      // … Documentation sources
    }

    if (value instanceof LinkValue) return ResultType.Link;

    if (Array.isArray(value)) return ResultType.Array;

    switch (typeof value) {
      case 'number':
      case 'bigint':
        return ResultType.Number;
      case 'boolean':
        return ResultType.Boolean;
      case 'object':
        if (value === null) return ResultType.String; // treat null as string
        return ResultType.Json;
      case 'string':
      case 'undefined': // fallback
      case 'symbol': // fallback
      case 'function': // fallback
        return ResultType.String;
    }
  }

  async download(field?: string): Promise<void> {
    const resultId = this.resultId();
    const result = this.result.value();

    if (!resultId && !result) return;

    const link = document.createElement('a');

    if (!field) {
      link.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(result));
      link.download = `result-${resultId}.json`;
      return link.click();
    }

    if (!(field in result)) return;
    const value = fixDataValue(result[field]) as unknown;

    let blob: Blob;

    if (value instanceof QualifiedInputValue) {
      blob = new Blob([JSON.stringify(value.value)], { type: value.mediaType });
    } else if (value instanceof LinkValue) {
      const response = await fetch(value.href);
      blob = await response.blob();
    } else {
      blob = new Blob([JSON.stringify(value)], { type: 'application/json' });
    }

    link.download = `result-${resultId}-${field}.json`;
    link.href = URL.createObjectURL(blob);
    return link.click();
  }

  asJsonTableRows(value: unknown): Array<Record<string, unknown>> {
    if (!value || !(typeof value === 'object') || !('data' in value) || !('schema' in value))
      return [];

    return value.data as Array<Record<string, unknown>>;
  }

  columns(value: unknown): Column[] {
    if (!value || !(typeof value === 'object') || !('data' in value) || !('schema' in value))
      return [];

    const schema = value.schema;
    if (!schema || !(typeof schema === 'object')) return [];

    return tableColumnInfoFromValue(
      value.schema as Record<string, unknown>,
      this.asJsonTableRows(value),
    );
  }
}

/** A data resource's `description`, e.g. a note on how to read a climate-risk table. */
function dataResourceDescription(value: unknown): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  if ('description' in value && typeof value.description === 'string') return value.description;
  return undefined;
}

/** Returns the Data Resource name when a result value contains one. */
function dataResourceTitle(value: unknown): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  if ('title' in value && typeof value.title === 'string') return value.title;
  if ('name' in value && typeof value.name === 'string') return value.name;
  return undefined;
}

enum ResultType {
  Boolean = 'boolean',
  Errors = 'errors',
  Input = 'input',
  Json = 'json',
  JsonTable = 'jsonTable',
  Ndvi = 'ndvi',
  Number = 'number',
  String = 'string',
  Link = 'link',
  Array = 'array',
}

/**
 * Fixes the given data value to ensure it is properly typed as either a Link or a QualifiedInputValue.
 */
export function fixDataValue(data: InlineOrRefData): InlineOrRefData {
  if (data instanceof QualifiedInputValue) return data;
  if (data instanceof LinkValue) return data;

  // type was link but not in Link class format, try to fix it
  if (typeof data === 'object' && 'href' in data && 'rel' in data) {
    const linkData = data as {
      href: string;
      rel: string;
      type?: string;
      templated?: boolean;
      varBase?: string;
      hreflang?: string;
      title?: string;
      length?: number;
    };
    const link = new LinkValue();
    link.href = linkData.href;
    link.rel = linkData.rel;
    link.type = linkData.type;
    link.templated = linkData.templated;
    link.varBase = linkData.varBase;
    link.hreflang = linkData.hreflang;
    link.title = linkData.title;
    link.length = linkData.length;
    return link;
  }

  if (typeof data === 'object' && 'value' in data && 'mediaType' in data) {
    const qualifiedValueData = data as {
      value: unknown;
      mediaType: string;
      encoding?: string;
      schema?: Schema;
    };
    const qualifiedValue = new QualifiedInputValue();
    qualifiedValue.value = qualifiedValueData.value;
    qualifiedValue.mediaType = qualifiedValueData.mediaType;
    qualifiedValue.encoding = qualifiedValueData.encoding;
    qualifiedValue.schema = qualifiedValueData.schema;
    return qualifiedValue;
  }

  return data;
}
