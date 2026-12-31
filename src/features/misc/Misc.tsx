import { Layout } from "../../components/Layout";

const Misc = () => {
  return (
    <Layout title="Misc" currentPath="/misc">
      <div class="text-white px-[1%] flex flex-col items-center gap-3 py-20">
        <p aria-hidden="true" class="text-4xl">
          🚧
        </p>
        <h1 class="text-lg font-bold">Under Construction</h1>
        <p class="text-sm">このページは準備中です。</p>
      </div>
    </Layout>
  );
};

export default Misc;
