import { PUBLIC_ROUTES } from "../Router/Routes";

export const isNullOrUndefined = (value: any): value is null | undefined => {
  return value === null || value === undefined;
};

export const isPublicRoute = (currentPath: string): boolean => {
  return (
    PUBLIC_ROUTES?.some((route) => {
      const routeFirstSegment = route.path.split("/")[1]?.split(":")[0];
      const currentFirstSegment = currentPath.split("/")[1];

      const isMatch = routeFirstSegment === currentFirstSegment;
      const shouldInclude = route.shouldExcludeFromPublicCheck !== true;
      return isMatch && shouldInclude;
    }) ?? false
  );
};
export function serializeJson(jsonData: any): string {
  try {
    const stringified = JSON.stringify(jsonData);
    if (stringified === "{}") {
      return "";
    }

    if (!jsonData) {
      return "";
    }

    return stringified;
  } catch (err) {
    return "";
  }
}

export const deserializeJson = (riskyData: any, fallback: any) => {
  try {
    return JSON.parse(riskyData);
  } catch (err) {
    return fallback;
  }
};
