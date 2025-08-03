import NotFound from "@/screens/notFound";
import useCurrentPath from "@/hooks/useCurrentPath";

export default () => {
  const PATH = useCurrentPath();
  console.log("====================NAVIGATION PATH================");
  console.log(PATH);
  console.log("==================END==================");

  if (!PATH.exist) return <NotFound />;

  return <div></div>;
};
