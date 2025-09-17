import Button from "./Button";

const PaymentBox = () => {
    return (
        <>
        <h5>Payment</h5>

      <div className="button-container-row">
        <Button className="card-button">Card</Button>
        <Button className="card-button">Invoice</Button>
      </div>
      </>
    )
}
export default PaymentBox;