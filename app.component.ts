import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  logedIn=false;
  password='';
  Step=1;
  Step2=1;
  Color='black';
  title = 'app works!';
  Obj:any={
    AshomNum:'',
    AshumPrice:'',
    QS:'',
    QD:'',
    DV:'',
    RateOsolSena3ya:'',
    RateOsolMonnsha2a:'',
    WithOutQima:'',
    Safi:'',
    Mowareds:['','','',''],
    MowaredStratejya:'',
    OsolTotal:'',
    Egmali:'',
    EgmaliRange:'',
    Amleen:[{
      label:'الإدارة العليا',
      items:[{
        num:'',
        years:'',
        total:''
      }]
    },{
      label:'الإدارة الوسطي',
      items:[{
        num:'',
        years:'',
        total:''
      }]
    },{
      label:'الإدارة التشغيلية',
      items:[{
        num:'',
        years:'',
        total:''
      }]
    }],
    Range:0,
    DaragaKhebra:'',
    StrategeCount:'',
    StrategeTotal:'',
    StrategeSpeed:'',
    Ebtqars:[
      {label:'الإبتكارات في المنتجات',value:''},
      {label:'الإبتكارات في الأنشطة الأساسية',value:''},
      {label:'الإبتكارات في الأنشطة الداعمة',value:''},
      
    ],
    EbtqarsTotal:'',
    EbtqarsRate:'',
    Engaz:[
      {
        label:'الأهداف المالية (الربح)',
        1:'',
        2:'',
        3:'',
        4:.3,
        5:''
      },
      {
        label:'أهداف العملاء (خفض الشكاوي)',
        1:'',
        2:'',
        3:'',
        4:.25,
        5:''
      },
      {
        label:'الأهداف الإنتاجية (حجم الإنتاج)',
        1:'',
        2:'',
        3:'',
        4:.1,
        5:''
      },
      {
        label:'أهداف العاملين (حوافز)',
        1:'',
        2:'',
        3:'',
        4:.15,
        5:''
      },
      {
        label:'أهداف التدريب والتطوير (المنفق)',
        1:'',
        2:'',
        3:'',
        4:.2,
        5:''
      },
    ]
    ,EngaxRate:'',
    Kafaa:[{
      label:'الخبرة',
      key:'DaragaKhebra',
      rate:.25
    },{
      label:'الابتكار',
      key:'EbtqarsRate',
      rate:.3
    },{
      label:'الفعالية',
      key:'EngaxRate',
      rate:.25
    },{
      label:'توقيت القرار',
      key:'StrategeSpeed',
      rate:.2
    }]
    ,KafaaRate:'',
    Final1:0.15,
    Final2:0.45,
    Final3:0.4,
    Final:'',
    Text:''
  }
  error='';
  removeItem(ii,i){
    console.log(this.Obj.Amleen[ii].items[i]);
    this.Obj.Amleen[ii].items.slice(1,i);
  }
  LogIn()
  {
    if(this.password=='sherif')
        this.logedIn=true;
    else
        this.error='كلمة المرور خاطئة';
  }
  Change()
  {
    this.Obj.QS = parseFloat(this.Obj.AshumPrice) * parseFloat(this.Obj.AshomNum)
    this.Obj.DV = parseFloat(this.Obj.QS)-parseFloat(this.Obj.QD);
    let tt = this.Obj.RateOsolMonnsha2a - this.Obj.RateOsolSena3ya
    let t = tt * this.Obj.DV;
    this.Obj.WithOutQima = t.toFixed(2);
    this.Obj.Safi = parseFloat(this.Obj.DV)-parseFloat(this.Obj.WithOutQima);

    let Total0 = 0;
    this.Obj.Mowareds.forEach((el,ii) => {
      Total0 += this.Obj.Mowareds[ii];
    }); 
    this.Obj.MowaredStratejya=Total0;
    this.Obj.Egmali=this.Obj.Safi+this.Obj.MowaredStratejya;
    this.Obj.EgmaliRange=parseFloat((parseFloat(this.Obj.Egmali)/parseFloat(this.Obj.OsolTotal)).toFixed(3));
    let Total=0;
    let Count = 0;
    this.Obj.Amleen.forEach((el,ii) => {
      this.Obj.Amleen[ii].items.forEach((element,i) => {
        this.Obj.Amleen[ii].items[i].total=parseFloat(this.Obj.Amleen[ii].items[i].num) * parseFloat(this.Obj.Amleen[ii].items[i].years)
        Total +=  parseFloat(this.Obj.Amleen[ii].items[i].total)
        Count +=  parseFloat(this.Obj.Amleen[ii].items[i].num)
        });
    });
    console.log(Total,Count);
    this.Obj.Range=(Total/Count).toFixed(2)
    if(this.Obj.Range<=2 )
        this.Obj.DaragaKhebra=0.2
    else if(this.Obj.Range<=6 )
        this.Obj.DaragaKhebra=0.4
    else if(this.Obj.Range<=10 )
        this.Obj.DaragaKhebra=0.6
    else if(this.Obj.Range<=15 )
        this.Obj.DaragaKhebra=0.8
    else if(this.Obj.Range>15 )
        this.Obj.DaragaKhebra=1
    this.Obj.StrategeSpeed=(parseFloat(this.Obj.StrategeCount) / parseFloat(this.Obj.StrategeTotal) ).toFixed(3)

    Total=0;
    this.Obj.Ebtqars.forEach((el,ii) => {
        Total +=  (!isNaN(parseFloat(this.Obj.Ebtqars[ii].value)))?parseFloat(this.Obj.Ebtqars[ii].value):0
        console.log(Total);
    });
    this.Obj.EbtqarsTotal=Total;

    if(this.Obj.EbtqarsTotal<=2 )
        this.Obj.EbtqarsRate=0.2
    else if(this.Obj.EbtqarsTotal<=6 )
        this.Obj.EbtqarsRate=0.4
    else if(this.Obj.EbtqarsTotal<=10 )
        this.Obj.EbtqarsRate=0.6
    else if(this.Obj.EbtqarsTotal<=15 )
        this.Obj.EbtqarsRate=0.8
    else if(this.Obj.EbtqarsTotal>15 )
        this.Obj.EbtqarsRate=1

       Total = 0;
    this.Obj.Engaz.forEach((el,ii) => {
      this.Obj.Engaz[ii][3]=  (parseFloat(this.Obj.Engaz[ii][2]) / parseFloat(this.Obj.Engaz[ii][1])).toFixed(3)
      this.Obj.Engaz[ii][5]=  parseFloat((parseFloat(this.Obj.Engaz[ii][3]) * parseFloat(this.Obj.Engaz[ii][4])).toFixed(3))
      Total += this.Obj.Engaz[ii][5];
    }); 
    this.Obj.EngaxRate =parseFloat(Total.toFixed(3));

    let Total2 = 0;
    this.Obj.Kafaa.forEach((el,ii) => {
      this.Obj.Kafaa[ii].result=  parseFloat((parseFloat(this.Obj[el.key]) * parseFloat(this.Obj.Kafaa[ii].rate)).toFixed(2))
      Total2 += this.Obj.Kafaa[ii].result;
    }); 
    this.Obj.KafaaRate =parseFloat(Total2.toFixed(2));

    this.Obj.Final = (this.Obj.Final1 +(this.Obj.EgmaliRange * this.Obj.Final2) + (this.Obj.KafaaRate * this.Obj.Final3)).toFixed(3)
    if(this.Obj.EgmaliRange<=0.3){
      this.Obj.Text='<label style="color:red">week</label>';
    }
    else if(this.Obj.EgmaliRange<=0.5){
      this.Obj.Text='<label style="color:yellow">normal</label>';
    }
    else{
      this.Obj.Text='<label style="color:green">strong</label>';
    }
  }
}
