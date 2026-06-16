const API_BASE_URL = "http://localhost:8000";

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: unknown;
  headers?: Record<string, string>;
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {

  const {
    method = "GET",
    body,
    headers = {},
  } = options;


  const config: RequestInit = {
    method,

    headers: {
      "Content-Type": "application/json",
      ...headers,
    },

    credentials: "include",
  };

    if (body) {
      config.body =
        JSON.stringify(body);
    }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    config
  );

  const data =
    await response.json();

  if (!response.ok) {

  console.log(
    "API ERROR FULL =",
    JSON.stringify(data, null, 2)
  );

  if (data.data?.errors) {
    console.log(
      "VALIDATION ERRORS =",
      data.data.errors
    );
  }

    throw new Error(
      data.message ||
      "Une erreur est survenue"
    );
  }
    return data;
  }

// ======================
// AUTH API
// ======================

export const authApi = {

  login: (
    email: string,
    password: string
  ) =>

    request<{
      success: boolean;

      message: string;

      data: {
        user:
          import("@/types").User;

      };
    }>("/auth/login", {

      method: "POST",

      body: {
        email,
        password,
      },
    }),

  register: (
    name: string,
    email: string,
    password: string
  ) =>

    request<{
      success: boolean;

      message: string;

      data: {
        user:
          import("@/types").User;

      };
    }>("/auth/register", {

      method: "POST",

      body: {
        name,
        email,
        password,
      },
    }),

  me: () =>

    request<{
      success: boolean;

      data: {
        user:
          import("@/types").User;
      };
    }>("/auth/profile"),

  updateProfile: (
    data: Partial<
      import("@/types").User
    >
  ) =>

    request<{
      success: boolean;

      data: {
        user:
          import("@/types").User;
      };
    }>("/auth/profile", {
      method: "PUT",
      body: data,
    }),

    updatePassword: (
      data: {
        currentPassword: string;
        newPassword: string;
      }
    ) =>
      request<{
        success: boolean;
        message: string;
      }>("/auth/password", {
        method: "PUT",
        body: data,
      }),
    logout: () =>
    request<{
      success: boolean;
      message: string;
    }>("/auth/logout", {
      method: "POST",
    }),
    };
// ======================
// PROJECTS API
// ======================

export const projectsApi = {

  getAll: () =>

    request<{
      success: boolean;

      data: {
        projects:
          import("@/types").Project[];
      };
    }>("/projects"),

  getOne: (id: string) =>

    request<{
      success: boolean;

      data: {
        project:
          import("@/types").Project;
      };
    }>(`/projects/${id}`),

  create: (
    data: {
      name: string;
      description?: string;
      contributors?: string[];
    }
  ) =>

    request("/projects", {

      method: "POST",

      body: data,
    }),


    update: (

      id: string,
      data: any
    ) =>

    request(
      `/projects/${id}`,
      {
        method: "PUT",
        body: data,
      }
    ),

  delete: (id: string) =>

    request(
      `/projects/${id}`,
      {
        method: "DELETE",
      }
    ),

    addContributor: (
  projectId: string,
  email: string
) =>
  request(
    `/projects/${projectId}/contributors`,
    {
      method: "POST",
      body: {
        email,
        role: "CONTRIBUTOR",
      },
    }
  ),
};

// ======================
// TASKS API
// ======================

export const tasksApi = {

  getMyTasks: () =>
    request<{
      success: boolean;
      data: {
        tasks: import("@/types").Task[];
      };
    }>("/dashboard/assigned-tasks"),

    getAll: (projectId: string) =>

      request(
        `/projects/${projectId}/tasks`
      ),


      getOne: (
      projectId: string,
      taskId: string
    ) =>
      request(
        `/projects/${projectId}/tasks/${taskId}`
      ),

    create: (
      projectId: string,
      data: any
    ) =>
      request(
        `/projects/${projectId}/tasks`,
        {
          method: "POST",
          body: data,
        }
      ),

      update: (
      projectId: string,
      taskId: string,
      data: any
    ) =>
      request(
        `/projects/${projectId}/tasks/${taskId}`,
        {
          method: "PUT",
          body: data,
        }
      ),

    delete: (
      projectId: string,
      taskId: string
    ) =>
      request(
        `/projects/${projectId}/tasks/${taskId}`,
        {
          method: "DELETE",
        }
      ),
};

// ======================
// USERS API
// ======================

export const usersApi = {

  getAll: () =>

    request<{
      success: boolean;
      data: {
        users: import("@/types").User[];
      };
    }>("/users"),

  search: (
    query: string
  ) =>

    request<{
      success: boolean;
      data: {
        users: import("@/types").User[];
      };
    }>(
      `/users/search?query=${encodeURIComponent(query)}`
    ),
};

// ======================
// COMMENTS API
// ======================

export const commentsApi = {

  getByTask: (
    projectId: string,
    taskId: string
  ) =>
    request(
      `/projects/${projectId}/tasks/${taskId}/comments`
    ),

  create: (
    projectId: string,
    taskId: string,
    content: string
  ) =>
    request(
      `/projects/${projectId}/tasks/${taskId}/comments`,
      {
        method: "POST",
        body: {
          content,
        },
      }
    ),
};

export const TEST_IMPORT = true;