const IMG=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const IMGS={women:['1490481651871-ab68de25d43d','1469334031218-e382a71b716b','1515886657613-9f3515b0c78f','1445205170230-053b83016050'],men:['1507679799987-c73779587ccf','1523381210434-271e8be1f52b','1488161628813-04466f872be2','1492562080023-ab3db95bfbce'],accessories:['1441986300917-64674bd600d8','1483985988355-763728e1935b','1523293182086-7651a899d37f','1553062407-98eeb64c6a62']};
const COL={women:['Ivory','Sand','Black'],men:['Navy','Stone','Black'],accessories:['Black','Tan']};
const SZ={w:['XS','S','M','L','XL'],m:['S','M','L','XL','XXL']};
// [name, category, price LKR, original price (0 = none), size set, description]
const RAW=[
['Elegant Linen Dress','women',8500,0,'w','Breathable European linen with a relaxed A-line drape, made for humid Colombo days.'],
['Classic Summer Blouse','women',4900,5900,'w','A light, softly structured blouse with pearl-toned buttons. Easy from office to evening.'],
['Premium Cotton Shirt','women',5500,0,'w','Crisp long-staple cotton with a tailored fit and a clean, modern collar.'],
['Modern Office Trousers','women',7200,0,'w','High-waisted, wrinkle-resistant trousers with a straight leg and a fluid fall.'],
['Casual Midi Dress','women',7900,9500,'w','A breezy midi cut with a gentle waist tie, ideal for weekend lunches and beach trips.'],
['Signature Handbag','women',12500,0,0,'Our signature structured bag in textured vegan leather with a suede-soft lining and gold-tone hardware.'],
['Everyday Top','women',2900,0,'w','A soft cotton-modal top that layers well and keeps its shape wash after wash.'],
['Elegant Skirt','women',4800,5800,'w','A pleated midi skirt with a satin sheen that moves beautifully.'],
['Premium Oxford Shirt','men',6500,0,'m','Classic Oxford weave with a button-down collar and a refined slim cut.'],
['Classic Linen Shirt','men',5900,6900,'m','Lightweight linen that stays cool in tropical heat and softens with every wear.'],
['Slim Fit Trousers','men',7500,0,'m','Sharp, stretch-comfort trousers with a tapered leg for a polished silhouette.'],
['Casual Polo Shirt','men',3900,4900,'m','Pique cotton polo with a ribbed collar and a clean, minimal chest.'],
['Essential Cotton T-shirt','men',3500,0,'m','Heavyweight combed cotton in a boxy-but-tailored fit. The tee you reach for daily.'],
['Premium Chino Pants','men',7900,9500,'m','Garment-washed cotton twill chinos with a comfortable mid-rise and clean taper.'],
['Smart Casual Blazer','men',16500,19500,'m','An unstructured, half-lined blazer in a breathable wool blend. Dressy, never stiff.'],
['Everyday Shorts','men',2900,4800,'m','Quick-dry cotton blend shorts with a 7-inch inseam and hidden zip pocket.'],
['Classic Leather Belt','accessories',3800,0,0,'Full-grain leather with a brushed bronze buckle. Built to age gracefully.'],
['Minimalist Watch','accessories',14500,17500,0,'A slim 38mm case, scratch-resistant glass and a genuine leather strap. Quietly confident.'],
['Premium Sunglasses','accessories',5500,0,0,'Lightweight acetate frames with UV400 lenses and a timeless silhouette.'],
['Leather Wallet','accessories',4200,0,0,'A slim bifold with six card slots and a note compartment, finished by hand.'],
['Everyday Tote Bag','accessories',6200,7800,0,'A roomy canvas-and-leather tote that fits a laptop, a lunch and a little more.'],
['Fashion Scarf','accessories',2800,0,0,'A featherlight printed scarf that works as a neck wrap, hair tie or bag accent.'],
['Signature Cap','accessories',2200,0,0,'A six-panel cotton cap with a tonal embroidered monogram and adjustable strap.'],
['Elegant Handbag','accessories',11500,0,0,'A compact top-handle bag with a detachable strap and a magnetic closure.']
];
const PRODUCTS=RAW.map(([name,cat,price,orig,sz,desc],i)=>({id:i+1,name,cat,price,orig,sizes:SZ[sz]||[],colors:COL[cat],stock:name==='Smart Casual Blazer'?0:(i*7%13)+3,desc,pop:(i*37%24)+1,img:[0,1,2].map(k=>IMG(IMGS[cat][(i+k)%4]))}));
