import { Review, type Params } from "@/app/verification/Review";
export default function Page(props: Params) {
  return <Review {...props} admin />;
}
