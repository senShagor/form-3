function submitHandler() {
    let name = document.getElementById('name').value;
    let phone = document.getElementById('phone').value;
    let message = document.getElementById('message').value;

    if (name == '' || phone == '' ||  message =='') {
        alert('No')

    } else {
        alert(' Yes')
    }
}

