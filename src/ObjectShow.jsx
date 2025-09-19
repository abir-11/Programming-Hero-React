export default function ObjectShow(){
    const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};
return(
    <div style={{
        border:"1px solid salmon",
        borderRadius:"10px",
        padding:"10px" 
    }}>
        <h1 style={{fontSize:"16px"}}>Name:{user.name}</h1>
        <img src={user.imageUrl} alt="" style={{borderRadius:"50%"}} />
    </div>
)
}