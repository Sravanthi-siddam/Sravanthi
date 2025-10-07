function App()
{
    return(
        <>
        <header></header>
        isAdmin?<Admin></Admin>:null
        </>
    );
}
let loggedIn=false;
let isAdmin=true;
function header(){
    return
    {
    <ul>
        <li>home</li>
        <li>about us</li>
        <li> contact us</li>
        {
            loggedIn?(<li>logout</li>):(<li>login</li>)
        }
    </ul>

    }
}
function Admin()
{
    return
    {
        <h1>AdminDashboard </h1>

    }
}
export default App;