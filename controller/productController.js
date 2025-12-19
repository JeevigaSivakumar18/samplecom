const productmodel = require('../models/productModel');

const addproduct = (req,res) => {
    try{
    const {id , name , price , quantity}  = req.body;
    if(!id || !name || !price || !quantity) {
        res.status(400).json({message : "Fill all fields"});
    }else{
    res.status(200).json({message : "User details received successfully"});
}
}catch(err){
          console.log(err);
}
}

const findprod = async(req,res) => {
    const id = req.params.id;
    
    const prod = await productModel.findOne({id : id });
    if(!prod){
        res.status(400).json({message : "id not found"});
    }else{
        res.status(200).json({message : "" })
    }
}


const removeprod = async (req, res) => {
  try {
    const id = req.params.id;

    const prodd = await productmodel.findOneAndDelete({ id });

    if (!prodd) {
      return res.status(404).json({ message: "ID not found" });
    }

    res.status(200).json({ message: "Product deleted" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.module = {
    addproduct,
    findprod,
    removeprod
}
