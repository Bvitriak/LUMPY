export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(pathname: `/${string}`) {
  return `${siteBasePath}${pathname}`;
}
