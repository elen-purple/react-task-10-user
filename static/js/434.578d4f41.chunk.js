"use strict";(globalThis.webpackChunkreact_task_10=globalThis.webpackChunkreact_task_10||[]).push([[434],{955(e,t,a){a.d(t,{u:()=>u});var s=a(3),i=a(350),n=a(892),r=a(470),l=a(820);const d=l.Ay.section`
  padding: 120px 0;
`,o=(0,l.Ay)(n.lV)`
  width: 528px;
  margin: 0 auto;
`,m=l.Ay.h1`
  margin: 0 auto;
  font-family: "Kumar One", serif;
  font-weight: 400;
  font-size: 80px;
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: max-content;
`,p=l.Ay.label`
  font-weight: 400;
  font-size: 24px;
  color: #fff;
  margin-bottom: 40px;
  display: block;
`,c=(0,l.Ay)(n.D0)`
  border: 3px solid;
  border-image: linear-gradient(90deg, #ff913d 0%, #7922e3 100%) 1;
  width: 528px;
  height: 48px;
  margin-top: 16px;
  background-color: #202020;
  font-size: 18px;
  color: #fff;
  padding: 0 24px;
  font-family: "Krub", sans-serif;

  &::placeholder {
    color: rgb(255, 255, 255, 0.5);
    font-size: 18px;
  }
`,h=l.Ay.button`
  width: 300px;
  font-size: 24px;
  padding: 12px 0;
  color: #fff;
  margin: 0 auto;
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
`;l.Ay.div`
  position: relative;
  width: 800px;
`,l.Ay.img`
  width: 800px;
  position: absolute;
  top: 0;
  left: 0;
`,l.Ay.img`
  width: 800px;
  filter: blur(20px);
`;var x=a(977),g=a(579);const u=e=>{let{type:t,error:a=""}=e;const l=(0,s.wA)(),u=(0,s.d4)(r.Ge);return(0,g.jsx)(n.l1,{initialValues:{name:"",email:"",password:"",title:"",tel:""},validate:e=>{const a={};if("register"===t)return e.email?/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(e.email)||(a.email="Invalid email address"):a.email="Required",e.name?e.name.split("").length<4&&(a.name="Name should have at least 4 symbols"):a.name="Required",e.password?e.password.split("").length<8&&(a.password="Password should have at least 8 symbols"):a.password="Required",a;"add"===t&&(e.title?e.name.split("").length<4&&(a.email="Name should have at least 4 symbols"):a.title="Required",e.tel?e.tel.split("").length<5&&(a.tel="Number should have at least 5 symbols"):a.tel="Required")},onSubmit:(e,a)=>{let{setSubmitting:s}=a;if("register"===t)setTimeout(()=>{l((0,i.kz)({name:e.name,email:e.email,password:e.password})),e.name="",e.email="",e.password="",s(!1)},400);else if("login"===t)setTimeout(()=>{l((0,i.E8)({email:e.email,password:e.password})),e.email="",e.password="",s(!1)},400);else if("add"===t){if(u.items.find(t=>t.name===e.title))return alert(`${e.title} is alredy in contacts`),void s(!1);l((0,x.IP)({name:e.title,number:e.tel})),e.title="",e.tel="",s(!1)}},children:e=>{let{isSubmitting:s}=e;return(0,g.jsxs)(d,{children:[(0,g.jsx)(m,{children:"register"===t?"Sign up":"login"===t?"Log in":"add"===t?"Add contact":""}),(0,g.jsxs)(o,{children:["register"===t?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(p,{children:(0,g.jsx)(c,{type:"text",placeholder:"Enter name",name:"name"})}),(0,g.jsx)(n.Kw,{name:"name",component:"p"})]}):(0,g.jsx)(g.Fragment,{}),"register"===t||"login"===t?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(p,{children:(0,g.jsx)(c,{type:"email",placeholder:"Enter email",name:"email"})}),(0,g.jsx)(n.Kw,{name:"email",component:"p"}),(0,g.jsx)(p,{children:(0,g.jsx)(c,{type:"password",placeholder:"Enter password",name:"password"})}),(0,g.jsx)(n.Kw,{name:"password",component:"p"})]}):(0,g.jsx)(g.Fragment,{}),"add"===t?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(p,{children:["Name",(0,g.jsx)(c,{type:"text",name:"title",pattern:"^[a-zA-Z\u0430-\u044f\u0410-\u042f]+((['\\- ][a-zA-Z\u0430-\u044f\u0410-\u042f ])?[a-zA-Z\u0430-\u044f\u0410-\u042f]*)*$",title:"Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan",required:!0,placeholder:"Anna"}),(0,g.jsx)(n.Kw,{name:"title",component:"p"})]}),(0,g.jsxs)(p,{children:["Number",(0,g.jsx)(c,{type:"tel",name:"tel",pattern:"^\\+?\\d{1,4}([.\\s\\-]?\\(?\\d{1,3}\\)?)*([.\\s\\-]?\\d{1,4}){1,3}$",title:"Phone number must be digits and can contain spaces, dashes, parentheses and can start with +",required:!0,placeholder:"0555417683"}),(0,g.jsx)(n.Kw,{name:"tel",component:"p"})]})]}):(0,g.jsx)(g.Fragment,{}),(0,g.jsx)("p",{children:a}),(0,g.jsx)(h,{type:"submit",disabled:s,children:"register"===t?"Sign up":"login"===t?"Log in":"add"===t?"Add":""})]})]})}})}},434(e,t,a){a.r(t),a.d(t,{default:()=>l});var s=a(838),i=a(410),n=a(955),r=a(579);function l(){return(0,r.jsxs)("section",{children:[(0,r.jsx)(n.u,{type:"add"}),(0,r.jsx)(i.d,{}),(0,r.jsx)(s.A,{})]})}}}]);
//# sourceMappingURL=434.578d4f41.chunk.js.map