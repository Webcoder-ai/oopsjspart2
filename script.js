//practise1 crete the class and get the object


class Housebuild{
    constructor( name,area,material,price){
        this.name=name;
        this.area=area;
        this.material=material;
        this.price=price;
    }

   
}
         Housebuild.prototype.opnehouse=function(){
            console.log(`${this.name} at 10am opening`);
            
         }

       let newhouse1= new Housebuild("Rajput family","coperative colony",["cement","rod","break"],"20lac");
       let newhouse2= new Housebuild("yadv family","nala colony",["mithi","rod","break"],"20lac");
       let newhouse3= new Housebuild("brhamn family","saguna colony",["cement","rod","break"],"20lac");
             newhouse2.opnehouse();





             //   this ka value difrent difent place pe value alag lag 




            // global chek 
            
            //    console.log(this);
         

            //    function normal check


            //    function call(){
            //       console.log(this);
                  
            //    }

            //    call();



              // es5 function inside object


                    //  let object={
                    //    name:"rohit",
                    //   fnc:function call(){
                    //       console.log(this.name);
                          
                    //   }
                    
                    //  }

                    //    object.fnc();
               


                    //   let obj={
                    //     fnc:()=>{
                    //         console.log(this);
                            
                    //     }
                    //   }
                    //   obj.fnc();
              
            let obj={
                 fnc:function(){
                    function cll(){
                    console.log(this);
                    
                    }
                    cll();
                 }
            }
            obj.fnc();



           //   call , apply , and bind;  

             // call 

            //     function greet(){
            //         console.log(` Helo ${this.name}`);
                     
            //     }

            //       greet.call({name:"Rohit"});

            //    let objs={
            //       Name:"rohit"
            //    }   


            //      function add(){
            //           console.log(this);
                      
            //      }
            //      add.call(objs);







                    function add(a,b){
                      console.log(`${this.age} ${a+b}`);
                      
                    }  

                      add.apply({age:25},[5,8]);




                       function sub(a,b){
                        console.log(`${this.add} ${a-b}`);
                        
                       }

                           let subt=  sub.bind({add:"ara"},6,4);

                            subt();                           





       

