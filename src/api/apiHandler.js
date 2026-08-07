export async function handleRequest(request) {
  try {
    const response = await request();

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Request failed."
      );
    }

    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      "Something went wrong."
    );
  }
}