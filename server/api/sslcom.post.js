import SSLCommerzPayment from "sslcommerz-lts";

export default eventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig();
  const appUrl = runtimeConfig.public.appUrl;
  const apiUrl = runtimeConfig.public.apiUrl;

  const { orderAmount, orderSerialID } = await readBody(event);

  let redirectUrl = `${appUrl}/order-online-payment?order_id=${orderSerialID}`;
  const data = {
    total_amount: Number(orderAmount),
    currency: "BDT",
    tran_id: orderSerialID,
    success_url: `${redirectUrl}&status=success`,
    fail_url: `${redirectUrl}&status=failed`,
    cancel_url: `${redirectUrl}&status=cancel`,
    ipn_url: `${apiUrl}/payment/ssl-validate-by-ipn`,
    shipping_method: "Courier",
    product_name: "food",
    product_category: "food",
    product_profile: "general",
    cus_name: "Customer Name",
    cus_email: "customer@example.com",
    cus_add1: "Dhaka",
    cus_add2: "Dhaka",
    cus_city: "Dhaka",
    cus_state: "Dhaka",
    cus_postcode: "1000",
    cus_country: "Bangladesh",
    cus_phone: "01711111111",
    cus_fax: "01711111111",
    ship_name: "default",
    ship_add1: "Dhaka",
    ship_add2: "Dhaka",
    ship_city: "Dhaka",
    ship_state: "Dhaka",
    ship_postcode: 1000,
    ship_country: "Bangladesh",
  };

  let isLive =
    runtimeConfig.SSL_PAYMENT_STORE_IS_LIVE === "true" ? true : false;

  const sslcz = new SSLCommerzPayment(
    runtimeConfig.SSL_PAYMENT_STORE_ID,
    runtimeConfig.SSL_PAYMENT_STORE_PASSWD,
    isLive,
  );

  const apiResponse = await sslcz.init(data);
  //
  return apiResponse;
});
