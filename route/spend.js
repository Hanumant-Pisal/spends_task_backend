const router = require("express").Router();
const spendsData =  require("../model/spend")

router.post("/add-spends", async (req, resp) => {
  try {
    const { Title, Amount, Category, Date} = req.body;

    if (!Title === String) {
      resp.status(400).json({ message: "title must be a String" });
    }

    if (Title.length <= 3) {
      resp
        .status(400)
        .json({ message: "title length should be greater than 3" });
    }

    if (Title.length > 50) {
      resp.status(400).json({ message: "title length should be less than 50" });
    }

    if (!Amount>0) {
      resp
        .status(400)
        .json({
          message: "Amount must be a positive number, keep greater than zero",
        });
    }

    const newSpend = new spendsData({
      Title: Title,
      Amount: Amount,
      Category: Category,
      Date:Date
    });

    await newSpend.save();

    resp.status(200).json({ message: "Spends added successfully" });

  } catch (error) {
    resp.status(500).json({ message: "Internal server error ", error });
  }
});



router.get("/get-all-spends", async(req,resp)=>{
      try {

        const allSpends = await spendsData.find().sort({createdAt:-1})

          if(!allSpends){
            resp.status(400).json({message:"No spends data"})
          }
          else{
            resp.json({status:"success",
                data:allSpends
            })
          }

     
      } catch (error) {
        resp.status(500).json({message:"internal server error"})
      }
});


router.put("/update-spends", async(req,resp)=>{

    try {

        const {id}= req.headers;
        const {Title,Amount,Category} = req.body;


        const isSpend = await spendsData.findById(id);

        if(!isSpend){
            resp.status(400).json({message:"no spends available"})
        }


        const spend = await spendsData.findByIdAndUpdate(id,({Title:Title,Amount:Amount,Category:Category}));

        resp.status(200).json({message:"spend update successfully"})

        
        
    } catch (error) {
        resp.status(500).json({message:"internal server error"})
    }

});


router.delete("/delete-spend", async(req, resp)=>{
    try {

        const {id}= req.headers;

        const isspend = await spendsData.findByIdAndDelete(id)

        if(!isspend){
            resp.status(400).json({message:"no spend "})
        }

        else{
            resp.status(200).json({message:"spends delete successfully"})
        }
        
    } catch (error) {
        resp.status(500).json({message:"internal server error"})
    }
})

module.exports = router;
