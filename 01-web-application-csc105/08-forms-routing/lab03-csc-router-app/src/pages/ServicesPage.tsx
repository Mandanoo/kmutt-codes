import { useNavigate } from "react-router-dom";

function ServicesPage() {
  const navigate = useNavigate();
  const handleDelayedNav = () => {
    setTimeout(() => {
      navigate("/about");
    }, 2000);
  };
  
  return (
    <>
      <h2>Services Page</h2>
      <button onClick={handleDelayedNav}>Go to About after 2 seconds</button>
    </>
  );
}

export default ServicesPage;