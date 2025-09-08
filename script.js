 $(document).on("mouseenter",function(){
      $("nav a").css("color" ,"black");
 });
 
 $("nav a").hover(
        function () {
          // change only the hovered element
          $(this).css({"color": "white",
             "text-decoration":"underline"
          });
        
        },
        function () {
          // reset only that element
          $(this).css({"color": "black",
            "text-decoration":"none"
          });
        }
      );

 $("button").on("click",function(){
    $(this).css({"background-color":"orange",
   "box-shadow":" 0 4px 12px rgba(0, 0, 0, 0.4)"
 });
   
    let button=$(this);
    setTimeout(function(){
       button.css({
            "box-shadow": "none",
            "background-color": "#6f4e37"
          });
        }, 1000);
    });

   