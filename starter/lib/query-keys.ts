export const queryKeys = {
  all: ["app"] as const,
  profile: () => [...queryKeys.all, "profile"] as const,
  resource: (name: string) => [...queryKeys.all, name] as const,
};
