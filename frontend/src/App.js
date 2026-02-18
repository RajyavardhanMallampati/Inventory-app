import React,{useState, useEffect} from "react";
import axios from "axios";
function App(){
  const [stocks,setStocks] = useState([]);
  const [name, setName]=useState("");
  const [price,setPrice]=useState("");
  const [quantity, setQuantity]=useState("");
  const API_URL="http://localhost:8080/stocks";
  useEffect(()=>{
    fetchStocks();
  },[]);
  const fetchStocks= async()=>{
    const response=await axios.get(API_URL);
    setStocks(response.data);
  };
  const addStock=async()=>{
    await axios.post(API_URL,{
      name:name,
      price:Number(price),
        quantity:Number(quantity)
    });
    setPrice("");
    setName("");
    setQuantity("");
    fetchStocks();
  };
  const deleteStock=async (id)=>{
    await axios.delete(`${API_URL}/${id}`);
    fetchStocks();
  };
  return(
      <div style={{padding:"20px"}}>
        <h2>Stock Management</h2>
          <div style={{display:"flex",gap:"15px",alignItems:"center"}}>
        <input placeholder="Stock Name" value={name} onChange={(e)=>setName(e.target.value)}/>
        <input placeholder="Stock Price" value={price} onChange={(e)=>setPrice(e.target.value)}/>
        <input placeholder="Quantity" value={quantity} onChange={(e)=>setQuantity(e.target.value)}/>

        <button onClick={addStock}>Add</button>
      </div>
                <table border="1" cellPadding="10" style={{marginTop:"20px",borderCollapse:"collapse",width:"100%"}}>
                  <thead>
                  <tr>
                    <th>Id</th>
                  <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                  </tr>
                  </thead>
                  <tbody>
                  {stocks.map((stock)=>(
                  <tr key={stock.id}>
                    <td>{stock.id}</td>
                  <td>{stock.name}</td>
                  <td>{stock.price}</td>
                    <td>{stock.quantity}</td>
                    <td>
          <button onClick={()=>deleteStock(stock.id)}>Delete</button>
                    </td>
                  </tr>
        ))}
                  </tbody>
                </table>
      </div>
  );
}
export default App;