interface OrderDetailsProps {
  params: Promise<{ id: string }>;
}
const OrderDetail = async ({ params }: OrderDetailsProps) => {
  const { id } = await params;

  return <div>{id}</div>;
};

export default OrderDetail;
