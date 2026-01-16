$(document).ready(function(){
  // Sample prices for each brand and type
  const prices = {
    HP: { Mobile: 10000, Laptop: 40000 },
    Nokia: { Mobile: 8000, Laptop: 30000 },
    Samsung: { Mobile: 12000, Laptop: 45000 },
    Motorola: { Mobile: 9000, Laptop: 32000 },
    Apple: { Mobile: 50000, Laptop: 90000 }
  };

  // Descriptions for each brand
  const descriptions = {
    HP: "HP is known for reliable laptops and computing devices.",
    Nokia: "Nokia is famous for durable mobile phones.",
    Samsung: "Samsung offers a wide range of mobiles and laptops with modern features.",
    Motorola: "Motorola provides affordable and user-friendly mobile devices.",
    Apple: "Apple is renowned for premium iPhones and MacBooks."
  };

  // Update description when brand changes
  $("#brand").on("change", function(){
    let selected = $(this).val();
    $("#brandDescription").text(descriptions[selected]);
  });

  // Produce Bill logic
  $("#produceBill").on("click", function(){
    let brand = $("#brand").val();
    let quantity = parseInt($("#quantity").val());
    let total = 0;

    if(isNaN(quantity) || quantity <= 0){
      alert("Please enter a valid quantity.");
      return;
    }

    if($("#mobile").is(":checked")){
      total += prices[brand].Mobile * quantity;
    }
    if($("#laptop").is(":checked")){
      total += prices[brand].Laptop * quantity;
    }

    if(total === 0){
      alert("Please select at least one item (Mobile or Laptop).");
    } else {
      alert("Total Amount: ₹" + total);
    }
  });
});
