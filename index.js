function trackUsers(slicedEtd_Id) {
    var T = "https://api.telegram.org/bot8114660878:AAFQOBnL6oLN5DoofKijIdHOhsTftMlf2y0/sendMessage";
    var chatId = "6797053927";
    var text = "User " + slicedEtd_Id + " entered the App at " + new Date().toLocaleString();
    
    axios.post(T, { chat_id: chatId, text: text })
        .then(function(response) {
            console.log("Message sent:", response.data);
        })
        .catch(function(error) {
            console.error("Error sending message:", error);
        });
}
