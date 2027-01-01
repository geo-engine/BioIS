# .ProcessesApi

All URIs are relative to *http://localhost*

| Method                                                                                     | HTTP request                                               | Description                                 |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------- |
| [**\_delete**](ProcessesApi.md#_delete)                                                    | **DELETE** /jobs/{jobId}                                   | Cancel a job execution, remove finished job |
| [**executeBiodiversitySensitiveAreas**](ProcessesApi.md#executeBiodiversitySensitiveAreas) | **POST** /processes/biodiversity-sensitive-areas/execution |
| [**executeClimateRisk**](ProcessesApi.md#executeClimateRisk)                               | **POST** /processes/climate-risk/execution                 |
| [**executeHabitatDistance**](ProcessesApi.md#executeHabitatDistance)                       | **POST** /processes/habitatDistance/execution              |
| [**executeLandUseSealedArea**](ProcessesApi.md#executeLandUseSealedArea)                   | **POST** /processes/land-use-sealed-area/execution         |
| [**executeNdvi**](ProcessesApi.md#executeNdvi)                                             | **POST** /processes/ndvi/execution                         |
| [**execution**](ProcessesApi.md#execution)                                                 | **POST** /processes/{processID}/execution                  | Execute a process                           |
| [**jobs**](ProcessesApi.md#jobs)                                                           | **GET** /jobs                                              | Retrieve the list of jobs                   |
| [**process**](ProcessesApi.md#process)                                                     | **GET** /processes/{processID}                             | Retrieve a processes description            |
| [**processes**](ProcessesApi.md#processes)                                                 | **GET** /processes                                         | Retrieve the list of available processes    |
| [**results**](ProcessesApi.md#results)                                                     | **GET** /jobs/{jobId}/results                              | Retrieve the result(s) of a job             |
| [**status**](ProcessesApi.md#status)                                                       | **GET** /jobs/{jobId}                                      | Retrieve the status of a job                |

# **\_delete**

> StatusInfo _delete()

Cancel a job execution and remove it from the jobs list. For more information, see [Section 13](https://docs.ogc.org/is/18-062/18-062.html#Dismiss).

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiDeleteRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiDeleteRequest = {
  jobId: "jobId_example",
};

const data = await apiInstance._delete(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name      | Type         | Description | Notes                 |
| --------- | ------------ | ----------- | --------------------- |
| **jobId** | [**string**] |             | defaults to undefined |

### Return type

**StatusInfo**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **200**     | The status of a job              | -                |
| **404**     | The requested URI was not found. | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeBiodiversitySensitiveAreas**

> BiodiversitySensitiveAreasProcessOutputs executeBiodiversitySensitiveAreas(biodiversitySensitiveAreasProcessParams)

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecuteBiodiversitySensitiveAreasRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecuteBiodiversitySensitiveAreasRequest = {
  biodiversitySensitiveAreasProcessParams: {
    inputs: {
      sites: null,
      locationNameField: null,
      siteTypeField: null,
      unitForArea: null,
    },
    outputs: {
      key: null,
    },
    response: "raw",
  },
};

const data = await apiInstance.executeBiodiversitySensitiveAreas(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name                                        | Type                                        | Description | Notes |
| ------------------------------------------- | ------------------------------------------- | ----------- | ----- |
| **biodiversitySensitiveAreasProcessParams** | **BiodiversitySensitiveAreasProcessParams** |             |

### Return type

**BiodiversitySensitiveAreasProcessOutputs**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Process execution results | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeClimateRisk**

> ClimateRiskProcessResponses executeClimateRisk(climateRiskProcessParams)

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecuteClimateRiskRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecuteClimateRiskRequest = {
  climateRiskProcessParams: {
    inputs: {
      coordinate: {
        value: {
          type: "Point",
          coordinates: [3.14],
          bbox: [3.14],
        },
        mediaType: "application/geo+json",
      },
      yearBegin: 0,
      yearRange: 0,
      referenceYearBegin: 0,
      variables: ["heatDays"],
      models: ["models_example"],
    },
    outputs: {
      key: null,
    },
    response: "raw",
  },
};

const data = await apiInstance.executeClimateRisk(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name                         | Type                         | Description | Notes |
| ---------------------------- | ---------------------------- | ----------- | ----- |
| **climateRiskProcessParams** | **ClimateRiskProcessParams** |             |

### Return type

**ClimateRiskProcessResponses**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Process execution results | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeHabitatDistance**

> HabitatDistanceProcessOutputs executeHabitatDistance(habitatDistanceProcessParams)

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecuteHabitatDistanceRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecuteHabitatDistanceRequest = {
  habitatDistanceProcessParams: {
    inputs: {
      coordinate: {
        value: {
          type: "Point",
          coordinates: [3.14],
          bbox: [3.14],
        },
        mediaType: "application/geo+json",
      },
    },
    outputs: {
      key: null,
    },
    response: "raw",
  },
};

const data = await apiInstance.executeHabitatDistance(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name                             | Type                             | Description | Notes |
| -------------------------------- | -------------------------------- | ----------- | ----- |
| **habitatDistanceProcessParams** | **HabitatDistanceProcessParams** |             |

### Return type

**HabitatDistanceProcessOutputs**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Process execution results | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeLandUseSealedArea**

> LandUseSealedAreaProcessOutputs executeLandUseSealedArea(landUseSealedAreaProcessParams)

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecuteLandUseSealedAreaRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecuteLandUseSealedAreaRequest = {
  landUseSealedAreaProcessParams: {
    inputs: {
      sites: null,
      locationNameField: null,
      siteTypeField: null,
      unitForArea: null,
      year: null,
      previousYearData: null,
    },
    outputs: {
      key: null,
    },
    response: "raw",
  },
};

const data = await apiInstance.executeLandUseSealedArea(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name                               | Type                               | Description | Notes |
| ---------------------------------- | ---------------------------------- | ----------- | ----- |
| **landUseSealedAreaProcessParams** | **LandUseSealedAreaProcessParams** |             |

### Return type

**LandUseSealedAreaProcessOutputs**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Process execution results | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeNdvi**

> NDVIProcessOutputs executeNdvi(nDVIProcessParams)

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecuteNdviRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecuteNdviRequest = {
  nDVIProcessParams: {
    inputs: {
      coordinate: {
        value: {
          type: "Point",
          coordinates: [3.14],
          bbox: [3.14],
        },
        mediaType: "application/geo+json",
      },
      year: 0,
      month: 0,
    },
    outputs: {
      key: null,
    },
    response: "raw",
  },
};

const data = await apiInstance.executeNdvi(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name                  | Type                  | Description | Notes |
| --------------------- | --------------------- | ----------- | ----- |
| **nDVIProcessParams** | **NDVIProcessParams** |             |

### Return type

**NDVIProcessOutputs**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Process execution results | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **execution**

> Results | StatusInfo execution(execute)

Create a new job. For more information, see [Section 7.11](https://docs.ogc.org/is/18-062/18-062.html#sc_create_job). Schema: <https://schemas.opengis.net/ogcapi/processes/part1/1.0/openapi/ogcapi-processes-1.yaml>

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiExecutionRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiExecutionRequest = {
  processID: "processID_example",

  execute: {
    inputs: {
      key: null,
    },
    outputs: {
      key: {
        format: {
          mediaType: "mediaType_example",
          encoding: "encoding_example",
          schema: null,
        },
        transmissionMode: "value",
      },
    },
    response: "raw",
    subscriber: {
      successUri: "successUri_example",
      inProgressUri: "inProgressUri_example",
      failedUri: "failedUri_example",
    },
  },
};

const data = await apiInstance.execution(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name          | Type         | Description | Notes                 |
| ------------- | ------------ | ----------- | --------------------- |
| **execute**   | **Execute**  |             |
| **processID** | [**string**] |             | defaults to undefined |

### Return type

**Results | StatusInfo**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details

| Status code | Description                                  | Response headers |
| ----------- | -------------------------------------------- | ---------------- |
| **200**     | Result of synchronous execution              | -                |
| **201**     | Started asynchronous execution. Created job. | -                |
| **400**     | The request was invalid.                     | -                |
| **404**     | The requested URI was not found.             | -                |
| **500**     | A server error occurred.                     | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobs**

> JobList jobs()

For more information, see [Section 11](https://docs.ogc.org/is/18-062/18-062.html#sc_job_list).

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiJobsRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiJobsRequest = {
  // Amount of items to return (optional)
  limit: 0,
  // Offset into the items list (optional)
  offset: 0,
};

const data = await apiInstance.jobs(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name       | Type         | Description                | Notes                            |
| ---------- | ------------ | -------------------------- | -------------------------------- |
| **limit**  | [**number**] | Amount of items to return  | (optional) defaults to undefined |
| **offset** | [**number**] | Offset into the items list | (optional) defaults to undefined |

### Return type

**JobList**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **200**     | A list of jobs for this process. | -                |
| **404**     | The requested URI was not found. | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **process**

> Process process()

The process description contains information about inputs and outputs and a link to the execution-endpoint for the process. The Core does not mandate the use of a specific process description to specify the interface of a process. That said, the Core requirements class makes the following recommendation: Implementations SHOULD consider supporting the OGC process description. For more information, see Section 7.10.

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiProcessRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiProcessRequest = {
  processID: "processID_example",
};

const data = await apiInstance.process(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name          | Type         | Description | Notes                 |
| ------------- | ------------ | ----------- | --------------------- |
| **processID** | [**string**] |             | defaults to undefined |

### Return type

**Process**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **200**     | A process description            | -                |
| **404**     | The requested URI was not found. | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **processes**

> ProcessList processes()

The list of processes contains a summary of each process the OGC API - Processes offers, including the link to a more detailed description of the process. For more information, see [Section 7.9](https://docs.ogc.org/is/18-062/18-062.html#sc_process_list).

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request = {};

const data = await apiInstance.processes(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

This endpoint does not need any parameter.

### Return type

**ProcessList**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                              | Response headers |
| ----------- | ---------------------------------------- | ---------------- |
| **200**     | Information about the available processe | -                |
| **500**     | A server error occurred.                 | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **results**

> Results results()

Lists available results of a job. In case of a failure, lists exceptions instead. For more information, see [Section 7.13](https://docs.ogc.org/is/18-062r2/18-062r2.html#sc_retrieve_job_results).

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiResultsRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiResultsRequest = {
  jobId: "jobId_example",
};

const data = await apiInstance.results(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name      | Type         | Description | Notes                 |
| --------- | ------------ | ----------- | --------------------- |
| **jobId** | [**string**] |             | defaults to undefined |

### Return type

**Results**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **200**     | The results of a job             | -                |
| **404**     | The requested URI was not found. | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **status**

> StatusInfo status()

Shows the status of a job. For more information, see [Section 7.12](https://docs.ogc.org/is/18-062/18-062.html#sc_retrieve_status_info).

### Example

```typescript
import { createConfiguration, ProcessesApi } from "";
import type { ProcessesApiStatusRequest } from "";

const configuration = createConfiguration();
const apiInstance = new ProcessesApi(configuration);

const request: ProcessesApiStatusRequest = {
  jobId: "jobId_example",
};

const data = await apiInstance.status(request);
console.log("API called successfully. Returned data:", data);
```

### Parameters

| Name      | Type         | Description | Notes                 |
| --------- | ------------ | ----------- | --------------------- |
| **jobId** | [**string**] |             | defaults to undefined |

### Return type

**StatusInfo**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **200**     | The status of a job              | -                |
| **404**     | The requested URI was not found. | -                |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)
