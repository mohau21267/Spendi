import { useState } from "react";

const VAT = 0.15;
const STORE_COLORS = {
  Checkers: "#dc2626", PnP: "#1d6fbf", Shoprite: "#db2777",
  SPAR: "#16a34a", Woolworths: "#78716c"
};
const STORES = ["Checkers", "PnP", "Shoprite", "SPAR", "Woolworths"];

const PRODUCTS = [
  { id:1, cat:"BAKERY", name:"Bread — Albany Superior", size:"700g",
    img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:17.99,PnP:18.49,Shoprite:19.99,SPAR:18.99,Woolworths:21.99}},
  { id:2, cat:"BAKERY", name:"Bread — Brown Sliced", size:"700g",
    img:"https://images.unsplash.com/photo-1586444248879-bc604bc77f90?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:15.99,PnP:15.99,Shoprite:16.99,SPAR:17.99,Woolworths:19.99}},
  { id:3, cat:"DAIRY", name:"Full Cream Milk", size:"1L",
    img:"https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:19.99,PnP:17.99,Shoprite:17.99,SPAR:18.99,Woolworths:22.99}},
  { id:4, cat:"DAIRY", name:"Eggs — Large Free Range", size:"x18",
    img:"https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:49.99,PnP:56.99,Shoprite:49.99,SPAR:75.99,Woolworths:91.99}},
  { id:5, cat:"DAIRY", name:"Butter — Lurpak", size:"250g",
    img:"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:79.99,PnP:79.99,Shoprite:79.99,SPAR:79.99,Woolworths:99.99}},
  { id:6, cat:"DAIRY", name:"Cheddar Cheese", size:"400g block",
    img:"https://images.unsplash.com/photo-1452195100486-9cc805987862?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:89.99,PnP:69.99,Shoprite:89.99,SPAR:79.99,Woolworths:94.99}},
  { id:7, cat:"MEAT", name:"Chicken Braai Pack", size:"1kg",
    img:"https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:129.97,PnP:63.68,Shoprite:59.99,SPAR:72.99,Woolworths:149.99}},
  { id:8, cat:"MEAT", name:"Beef Mince", size:"500g",
    img:"https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:69.99,PnP:84.99,Shoprite:69.99,SPAR:89.99,Woolworths:84.99}},
  { id:9, cat:"MEAT", name:"Chicken Breast Fillets", size:"700g–800g",
    img:"https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:79.99,PnP:50.99,Shoprite:79.99,SPAR:66.99,Woolworths:90.99}},
  { id:10, cat:"PANTRY", name:"White Rice — Tastic", size:"2kg",
    img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:39.99,PnP:29.99,Shoprite:39.99,SPAR:30.99,Woolworths:42.99}},
  { id:11, cat:"PANTRY", name:"Spaghetti Pasta", size:"500g",
    img:"https://images.unsplash.com/photo-1551462147-37885acc36f1?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:19.99,PnP:21.99,Shoprite:19.99,SPAR:22.99,Woolworths:22.99}},
  { id:12, cat:"PANTRY", name:"Sunflower Oil", size:"2L",
    img:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:69.99,PnP:84.99,Shoprite:69.99,SPAR:74.99,Woolworths:84.99}},
  { id:13, cat:"PANTRY", name:"Cake Flour — Snowflake", size:"2.5kg",
    img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:41.99,PnP:34.99,Shoprite:39.99,SPAR:44.99,Woolworths:41.99}},
  { id:14, cat:"PANTRY", name:"White Sugar", size:"2.5kg",
    img:"https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:57.99,PnP:64.99,Shoprite:64.99,SPAR:64.99,Woolworths:65.99}},
  { id:15, cat:"PANTRY", name:"Canned Tomatoes", size:"410g",
    img:"https://images.unsplash.com/photo-1594282418426-421e2e5de44e?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:25.99,PnP:24.99,Shoprite:24.99,SPAR:27.99,Woolworths:28.99}},
  { id:16, cat:"PANTRY", name:"Canned Baked Beans", size:"400g",
    img:"https://images.unsplash.com/photo-1584559582128-b8be739912e1?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:17.99,PnP:17.99,Shoprite:16.99,SPAR:19.99,Woolworths:17.99}},
  { id:17, cat:"BEVERAGES", name:"Rooibos Teabags", size:"80 pack",
    img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:56.99,PnP:59.99,Shoprite:56.99,SPAR:62.99,Woolworths:57.99}},
  { id:18, cat:"BEVERAGES", name:"Nescafé Classic Coffee", size:"200g",
    img:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:119.99,PnP:151.99,Shoprite:144.99,SPAR:157.99,Woolworths:149.99}},
  { id:19, cat:"HOUSEHOLD", name:"Dishwashing Liquid — Sunlight", size:"750ml",
    img:"https://images.unsplash.com/photo-1585652757141-8c6dc94e1e77?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:34.99,PnP:34.99,Shoprite:34.99,SPAR:39.99,Woolworths:34.99}},
  { id:20, cat:"HOUSEHOLD", name:"Laundry Powder — Omo", size:"2kg",
    img:"https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:99.99,PnP:99.99,Shoprite:99.99,SPAR:104.99,Woolworths:99.99}},
  { id:21, cat:"HOUSEHOLD", name:"Toilet Paper — Twinsaver", size:"9-roll",
    img:"https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=120&h=120&fit=crop&q=80",
    prices:{Checkers:59.99,PnP:74.99,Shoprite:49.99,SPAR:79.99,Woolworths:79.99}},
];

function getCheapest(prices) {
  const av = Object.entries(prices).filter(([,v]) => v != null);
  return av.length ? av.reduce((a,b) => a[1] < b[1] ? a : b) : null;
}
function getMostExp(prices) {
  const av = Object.entries(prices).filter(([,v]) => v != null);
  return av.length ? av.reduce((a,b) => a[1] > b[1] ? a : b) : null;
}

export default function App() {
  const [activeStore, setActiveStore] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const cats = [...new Set(PRODUCTS.map(p => p.cat))];

  let subtotal = 0;
  PRODUCTS.forEach(p => {
    const price = activeStore === "All"
      ? (getCheapest(p.prices) || [null,null])[1]
      : p.prices[activeStore];
    if (price) subtotal += price;
  });
  const vat = subtotal * VAT;
  const total = subtotal + vat;

  const storeTotals = {};
  STORES.forEach(s => { storeTotals[s] = PRODUCTS.reduce((sum,p) => sum + (p.prices[s] || 0), 0); });
  const bestEntry = Object.entries(storeTotals).reduce((a,b) => a[1] < b[1] ? a : b);
  const worstTotal = Math.max(...Object.values(storeTotals));
  const potSaving = worstTotal - bestEntry[1];

  return (
    <div style={{background:"#0a0a0a",minHeight:"100vh",fontFamily:"-apple-system,'Segoe UI',sans-serif",maxWidth:480,margin:"0 auto"}}>

      {/* Header */}
      <div style={{background:"linear-gradient(180deg,#0a0a0a 0%,#111 100%)",padding:"52px 20px 0",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div>
            <div style={{fontSize:28,fontWeight:900,color:"#fff",letterSpacing:-1,fontFamily:"Georgia,serif"}}>
              Spend<span style={{color:"#22c55e"}}>i</span>
            </div>
            <div style={{fontSize:11,color:"#444",letterSpacing:2,marginTop:2}}>GROCERY PRICE COMPARISON</div>
          </div>
          <div style={{width:38,height:38,borderRadius:"50%",background:"#1a1a1a",border:"1px solid #222",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="16" height="16" fill="none" stroke="#666" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
        </div>

        {/* Savings Hero */}
        {activeStore === "All" && (
          <div style={{background:"#111",borderRadius:16,padding:"16px 18px",marginBottom:16,border:"1px solid #1a1a1a"}}>
            <div style={{fontSize:10,color:"#444",letterSpacing:2,fontWeight:700,marginBottom:6}}>BEST BASKET THIS WEEK</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
              <div>
                <div style={{fontSize:36,fontWeight:900,color:"#22c55e",lineHeight:1,fontFamily:"Georgia,serif",letterSpacing:-1}}>
                  R{potSaving.toFixed(2)}
                </div>
                <div style={{fontSize:12,color:"#555",marginTop:4}}>saved at <span style={{color:"#22c55e",fontWeight:600}}>{bestEntry[0]}</span> vs most expensive</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:10,color:"#333",letterSpacing:1}}>BASKET</div>
                <div style={{fontSize:18,fontWeight:700,color:"#fff"}}>{PRODUCTS.length} items</div>
              </div>
            </div>
          </div>
        )}

        {/* Store Filter */}
        <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:16,scrollbarWidth:"none"}}>
          {["All",...STORES].map(s => (
            <button key={s} onClick={() => setActiveStore(s)}
              style={{flexShrink:0,border:"none",
                background: activeStore===s ? "#22c55e" : "#1a1a1a",
                color: activeStore===s ? "#000" : "#666",
                borderRadius:20,padding:"7px 14px",fontSize:12,
                fontWeight: activeStore===s ? 700 : 400,
                cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"}}>
              {s === "All" ? "All Stores" : s}
            </button>
          ))}
        </div>
      </div>

      {/* Category sections */}
      <div style={{padding:"8px 12px 100px"}}>
        {cats.map(cat => (
          <div key={cat}>
            <div style={{padding:"16px 4px 8px",fontSize:10,fontWeight:700,letterSpacing:2,color:"#333"}}>{cat}</div>
            {PRODUCTS.filter(p => p.cat===cat).map(p => {
              const cheapEntry = getCheapest(p.prices);
              const expEntry = getMostExp(p.prices);
              const [cheapStore, cheapPrice] = cheapEntry || [null,null];
              const [,expPrice] = expEntry || [null,null];
              const displayPrice = activeStore==="All" ? cheapPrice : p.prices[activeStore];
              const saving = expPrice&&cheapPrice ? expPrice-cheapPrice : 0;
              const savingPct = expPrice ? Math.round((saving/expPrice)*100) : 0;
              const isExpanded = expandedId===p.id;

              return (
                <div key={p.id} style={{background:"#111",borderRadius:16,marginBottom:8,border:"1px solid #1a1a1a",overflow:"hidden"}}>
                  <div onClick={() => setExpandedId(isExpanded?null:p.id)}
                    style={{padding:"14px",display:"flex",alignItems:"center",gap:14,cursor:"pointer"}}>
                    <div style={{width:60,height:60,borderRadius:12,overflow:"hidden",flexShrink:0,background:"#1a1a1a"}}>
                      <img src={p.img} alt={p.name}
                        style={{width:"100%",height:"100%",objectFit:"cover"}}
                        onError={e => {e.target.style.display="none";}}/>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:600,color:"#fff",lineHeight:1.3}}>{p.name}</div>
                      <div style={{fontSize:11,color:"#444",marginTop:2}}>{p.size}</div>
                      <div style={{display:"flex",alignItems:"baseline",gap:8,marginTop:6}}>
                        {displayPrice != null
                          ? <span style={{fontSize:20,fontWeight:800,color:"#22c55e",letterSpacing:-0.5,fontFamily:"Georgia,serif"}}>R{displayPrice.toFixed(2)}</span>
                          : <span style={{fontSize:12,color:"#444"}}>Not stocked</span>}
                        {activeStore==="All" && expPrice && expPrice!==displayPrice &&
                          <span style={{fontSize:12,color:"#333",textDecoration:"line-through"}}>R{expPrice.toFixed(2)}</span>}
                      </div>
                      {activeStore==="All" && saving>0.5 &&
                        <div style={{marginTop:6,display:"inline-flex",alignItems:"center",gap:5,background:"#0a1f12",borderRadius:4,padding:"3px 8px",border:"1px solid #1a3d2a"}}>
                          <span style={{fontSize:10,color:"#22c55e",fontWeight:700}}>{savingPct}% OFF · Save R{saving.toFixed(2)} at {cheapStore}</span>
                        </div>}
                    </div>
                    <span style={{color:"#333",fontSize:18,flexShrink:0,transform:isExpanded?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block"}}>›</span>
                  </div>

                  {isExpanded && (
                    <div style={{borderTop:"1px solid #1a1a1a",padding:"12px 14px",background:"#0d0d0d"}}>
                      <div style={{fontSize:9,fontWeight:700,letterSpacing:2,color:"#333",marginBottom:12}}>PRICE ACROSS STORES</div>
                      {Object.entries(p.prices).map(([store,price]) => {
                        const isBest = store===cheapStore && price!=null;
                        return (
                          <div key={store} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #111"}}>
                            <div style={{display:"flex",alignItems:"center",gap:10}}>
                              <div style={{width:8,height:8,borderRadius:"50%",background:STORE_COLORS[store]||"#333"}}/>
                              <span style={{fontSize:13,color:isBest?"#fff":"#444",fontWeight:isBest?600:400}}>{store}</span>
                              {isBest && <span style={{fontSize:9,background:"#0a1f12",color:"#22c55e",border:"1px solid #1a3d2a",borderRadius:3,padding:"2px 6px",fontWeight:700}}>BEST</span>}
                            </div>
                            <span style={{fontSize:13,fontWeight:isBest?700:400,color:isBest?"#22c55e":"#444"}}>
                              {price!=null?`R${price.toFixed(2)}`:"—"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        {/* Totals */}
        <div style={{background:"#111",borderRadius:16,border:"1px solid #1a1a1a",overflow:"hidden",marginTop:8}}>
          <div style={{padding:"13px 18px",display:"flex",justifyContent:"space-between",borderBottom:"1px solid #1a1a1a"}}>
            <span style={{fontSize:13,color:"#444"}}>Subtotal ({PRODUCTS.length} items)</span>
            <span style={{fontSize:13,color:"#666"}}>R{subtotal.toFixed(2)}</span>
          </div>
          <div style={{padding:"13px 18px",display:"flex",justifyContent:"space-between",borderBottom:"1px solid #1a1a1a"}}>
            <span style={{fontSize:13,color:"#444"}}>VAT (15%)</span>
            <span style={{fontSize:13,color:"#666"}}>R{vat.toFixed(2)}</span>
          </div>
          <div style={{padding:"16px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #1a1a1a"}}>
            <span style={{fontSize:14,fontWeight:700,color:"#fff"}}>Total incl. VAT</span>
            <span style={{fontSize:24,fontWeight:900,color:"#22c55e",fontFamily:"Georgia,serif",letterSpacing:-0.5}}>R{total.toFixed(2)}</span>
          </div>
          {activeStore==="All" && (
            <div style={{padding:"13px 18px",background:"#0a1f12",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:12,color:"#22c55e"}}>Saving vs most expensive basket</span>
              <span style={{fontSize:15,fontWeight:800,color:"#22c55e"}}>R{potSaving.toFixed(2)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:"#0a0a0a",borderTop:"1px solid #1a1a1a",padding:"12px 0 24px",display:"flex",justifyContent:"space-around"}}>
        {[
          {label:"List",path:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",active:true},
          {label:"Stores",path:"M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0zM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",active:false},
          {label:"Deals",path:"M9 14l2 2 4-4m-5-9h6l2 2v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7l2-2z",active:false},
          {label:"Account",path:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",active:false},
        ].map(tab => (
          <button key={tab.label} style={{background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",padding:"4px 16px",fontFamily:"inherit"}}>
            <svg width="22" height="22" fill="none" stroke={tab.active?"#22c55e":"#333"} strokeWidth="1.5" viewBox="0 0 24 24">
              <path d={tab.path}/>
            </svg>
            <span style={{fontSize:10,color:tab.active?"#22c55e":"#333",fontWeight:tab.active?700:400}}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}