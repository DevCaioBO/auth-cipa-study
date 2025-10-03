import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import {DrawerModule} from 'primeng/drawer'
import { ButtonModule } from 'primeng/button';
import {PanelMenu} from 'primeng/panelmenu'
@Component({
  selector: 'app-cipa-menu',
  imports: [MenuModule,DrawerModule,ButtonModule,PanelMenu],
  templateUrl: './cipa-menu.component.html',
  styleUrl: './cipa-menu.component.scss'
})
export class CipaMenuComponent {
  tivitLogo:string = 'assets/img/tivit-full-logo.jpg';
  tivitTinyLogo:string = 'assets/img/tivit-logo.svg';
  visible:boolean=false
  
  @Output() visibleChange:EventEmitter<boolean> = new EventEmitter<boolean>()
  @Input() showCandidates:boolean=false
  isMobile: boolean = window.innerWidth <= 767;
  @Output() showCandidatesChange: EventEmitter<boolean> =  new EventEmitter<boolean>();
  items: MenuItem[] =[
    {label: 'Home', icon: 'pi pi-home', routerLink: '/home'},
    {label:  'Candidatos', icon: 'pi pi-users',command: ()=>this.callCandidates() }
  ];

  callCandidates():void{
    this.showCandidatesChange.emit(!this.showCandidates);
  }

  closeCallback(mouse:MouseEvent):void{
    this.showCandidatesChange.emit(false)


  }

   @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isMobile = event.target.innerWidth <= 767;
    if (!this.isMobile) {
      this.visible = false; 
    }
  }
}
