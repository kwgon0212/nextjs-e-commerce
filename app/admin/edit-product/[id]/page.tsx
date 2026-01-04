interface AdminEditProductProps {
  params: Promise<{ id: string }>;
}
const AdminEditProduct = async ({ params }: AdminEditProductProps) => {
  const { id } = await params;
  return <div>{id}</div>;
};

export default AdminEditProduct;
