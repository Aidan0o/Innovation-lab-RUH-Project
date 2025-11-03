function Check(){
    console.log("Clicked")
    x=document.getElementById('E1').value//Records the values in the input fields as variables
    y=document.getElementById('E2').value
    if (x.trim() === "" || y.trim() === ""){//tests if the fields are empty, other conditions can be added if other things must be tested
        document.getElementById("test").innerHTML="Please enter a value in all required fields"
    }
    else{
        PassData=[x,y]//Storing multiple variables in a list lets you pass all the data at once
        console.log(PassData[1])//to test if the list was functional as a list
        document.getElementById("entery").innerHTML="value recorded"//using entery as the ID removes the input field when this is done, if you wanted to make it so multiple entries can be made then replace the innerHTML output with the original HTML so it empties the fields
        //Use a node file to post the value of x
    }
}
document.getElementById("Submit").addEventListener("click", Check)//runs the function when the Submit button is pressed
