interface AdminOrderDetailsProps {
  params: Promise<{ id: string }>;
}
const AdminOrderDetails = async ({ params }: AdminOrderDetailsProps) => {
  const { id } = await params;

  return <div>{id}</div>;
};

export default AdminOrderDetails;
