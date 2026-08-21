function getFormvalue() {
    //Write your code here
	const firstName = document.querySelector('[name=fname]').value.trim();
	const lastName = document.querySelector('[name=lname]').value.trim();

	alert(firstName+" "+lastName);

}
