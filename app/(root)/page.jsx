import { HomeLoader } from "@/lib/loaders/homeLoader";
import FullpageClient from "@/components/pages/FullpageClient";

export default async function MyPage() {
    const data = await HomeLoader();
    return <FullpageClient data={data} />;
}
