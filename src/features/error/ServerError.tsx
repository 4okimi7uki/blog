import { Layout } from "../../components/Layout";

export const ServerError = () => {
  return (
    <Layout title="500 Internal Server Error" currentPath="" canonicalPath={null}>
      <div className="flex flex-col gap-10">
        <h1 className="select-none font-[Manrope] text-[clamp(4rem,10vw,7rem)] font-medium text-primary-500 tracking-[-0.03em]">
          500<span class="sr-only"> Internal Server Error</span>
        </h1>
        <span
          aria-hidden="true"
          className="text-xs tracking-widest uppercase font-[monospace] text-line-default"
        >
          internal_server_error
        </span>
      </div>

      {/* Divider */}
      <div class="border-t border-line-default w-full" />

      {/* Message */}
      <div className="flex flex-col gap-2 my-3">
        <p className="text-sm text-[#e6edf3]">
          エラーが発生しました。時間をおいて再度お試しください。
        </p>
      </div>
    </Layout>
  );
};
