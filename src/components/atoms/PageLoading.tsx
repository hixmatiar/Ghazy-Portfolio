import { LoadingDots } from "./LoadingDots";

interface PageLoadingProps {
  label: string;
}

export function PageLoading({ label }: PageLoadingProps) {
  return (
    <div className="w-screen h-screen flex justify-center items-center bg-accent-navy text-vanilla">
      <LoadingDots label={label} />
    </div>
  );
}
