document.getElementById('loginBtn').addEventListener('click',function(e){
    e.preventDefault();
    
    const mobileNumber = document.getElementById('mobile-number').value.trim();
    const pinNumber = document.getElementById('pin-number').value.trim();

    console.log(mobileNumber,pinNumber)
    if ((mobileNumber.startsWith('01') && mobileNumber.length === 11) && pinNumber.length === 4){
        window.location.href = "./home.html"
    }
    else{
        alert('Invalid incredentials')
    }
})