interface ReviewProductProps {
  params: Promise<{ id: string }>;
}
const ReviewProduct = async ({ params }: ReviewProductProps) => {
  const { id } = await params;

  return <div>{id}</div>;
};

export default ReviewProduct;
