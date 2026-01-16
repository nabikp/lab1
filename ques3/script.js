$(document).ready(function(){
  // Background color
  $("#bgColor").on("change", function(){
    $("#birthdayCard").css("background-color", $(this).val());
  });

  // Font family
  $("#fontFamily").on("change", function(){
    $("#birthdayCard").css("font-family", $(this).val());
  });

  // Font size
  $("#fontSize").on("change", function(){
    $("#birthdayCard").css("font-size", $(this).val());
  });

  // Border style
  $("#borderStyle").on("change", function(){
    $("#birthdayCard").css("border-style", $(this).val());
  });

  // Update greeting text
  $("#updateText").on("click", function(){
    let newText = $("#customText").val();
    if(newText.trim() !== ""){
      $("#greeting").text(newText);
    }
  });
});
