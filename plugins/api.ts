let isRefreshing = false;

export default defineNuxtPlugin(() => {
  const { handleAuthError } = useAuth();

  const apiFetch = $fetch.create({
    async onResponseError({ response }) {
      if (isRefreshing) {
        return;
      }

      isRefreshing = true;
      handleAuthError({ status: response.status });
      isRefreshing = false;
    },
  });

  return {
    provide: {
      apiFetch,
    },
  };
});
