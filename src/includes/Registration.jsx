const Registration=()=>
{
    return(
        <div className="pp">
            <label for="first name">first name</label><br></br>
            <input type="text" name="first name" placeholder="write your firstname" /><br></br>
            <label for="last name">last name</label><br></br>
            <input type="text" name="last name" placeholder="write your lastname" /><br></br>
            <label for="Age">Age</label><br></br>
            <input type="number" name="Age" placeholder="write your Age" /><br></br>
            <label for="username">username</label><br></br>
                <input type="text" name="username" placeholder="write you user name"/><br></br>
                <label for="password">password</label><br></br>
                <input type="password" name="passsword" placeholder="write you password"/><br></br>
                <input type="submit" name="send" value="submit" />
        </div>
    )

    
}
export default Registration;