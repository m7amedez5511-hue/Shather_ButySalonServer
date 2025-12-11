import { Category } from "../../DB/Models/category.js";
import { Menu } from "../../DB/Models/menu.js";

// add Menu items
export const addMenuItems = async (req, res, next) => {
  const { itemNameEN, itemNameAR, itemPriceEN, itemPriceAr, categoryId } = req.body;

    // console.log(itemNameEN, itemNameAR, itemPriceEN, itemPriceAr, categoryId);
    

  //check category found
  const cateExist = await Category.findById(categoryId);
  if (!cateExist)
    return next(
      new Error("category not found chose anther category ", { cause: 404 })
    );

  //create menuItem object

  const itemObject = {
    itemNameEN,
    itemNameAR,
    itemPriceEN,
    itemPriceAr,
    categoryId,
  };

  //create item 

  const NewItem = await Menu.create(itemObject)
  res.status(200).json({
    success:true,
    masseg:"item create success",
    data :NewItem
  })
};


//get all Menu item 

export const getAllItems= async (req,res,next)=>{
    const allItems = await Menu.find()

    if(allItems.length == 0) return res.status(201).json({
        masseg:"items ia empty...",
        allItems
    })
     if(!allItems) return next(new Error ("items not found ",{cause:404}))


        res.status(200).json({
            success:true,
            masseg:"items success",
            data:allItems
        })
}


// update item in menu

export const updateItems=async (req,res,next)=>{
   const {itemNameEN,
    itemNameAr,
    itemPriceEN,
    itemPriceAR,
    categoryId} = req.body

    // console.log();
    
    const {itemId} = req.params

    //check categ found
    const cateExist = await Category.findById(categoryId);
  if (!cateExist)
    return next(
      new Error("category not found chose anther category ", { cause: 404 })
    );

    //check itemId 
    const itemExist = await Menu.findById(itemId);
  if (!itemExist)
    return next(
      new Error("items not found ", { cause: 404 })
    );
 

    const itemUpdaterObject = {
        itemNameEN,
        itemNameAr,
    itemPriceEN,
    itemPriceAR,
    categoryId
    }

    const updateItem = await Menu.findByIdAndUpdate({_id:itemId},itemUpdaterObject,{new:true})
    res.status(200).json({
        success:true,
        masseg:"item update true",
        data:updateItem
    })
}

//DELETE item in menu
export const deleteItems=async (req,res,next)=>{
    const {itemId} = req.params

    //check itemId 
    const itemExist = await Menu.findById(itemId);
  if (!itemExist)
    return next(
      new Error("items not found ", { cause: 404 })
    );

    const deleteItem = await Menu.findByIdAndDelete({_id:itemId})
    res.status(200).json({
        success:true,
        masseg:"item delete true",
        data:deleteItem
    })
}