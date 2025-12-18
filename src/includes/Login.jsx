const Login=()=>{
    return(
        <div className="id">
            
            <form action="" method="POST">
             <label for="username">username</label><br></br>
                <input type="text" name="username" placeholder="write you user name"/><br></br>
                <label for="password">password</label><br></br>
                <input type="password" name="passsword" placeholder="write you password"/><br></br>
                <div className="id">
                <input type="button" name="save" value="send" /><br></br>
                </div>
            </form>
        </div>
        
    )
}
export default Login;
