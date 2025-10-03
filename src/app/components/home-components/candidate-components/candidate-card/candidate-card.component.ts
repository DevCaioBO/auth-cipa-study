import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FragUser } from '../../../../models/frag-user';
import { RadioButton } from 'primeng/radiobutton'
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog'
import { formatterOfTime } from '../../../../utils/formatOfTime'
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-candidate-card',
  imports: [CardModule, ButtonModule, RadioButton, FormsModule, DialogModule],
  templateUrl: './candidate-card.component.html',
  styleUrl: './candidate-card.component.scss'
})
export class CandidateCardComponent implements OnInit {
  @Input() user!: FragUser;

  @Input() candidate: string = ""
  @Output() candidateChange = new EventEmitter<string>();

  @Input() visible: boolean = false
  // @Output() visibleChange = new EventEmitter<boolean>()



  ngOnInit(): void {
    console.log(this.user)
  }

  onChooseCandidate(value: string) {
    console.log(value)
    console.log(this.candidate)
    console.log(value === this.candidate)
    this.showDialog()

    this.candidate = value
    this.candidateChange.emit(value)
  }

  showDialog(): void {
    this.visible = !this.visible
    // this.visibleChange.emit(this.visible)

  }
  cancelVote(): void {
    this.candidate = ""
    this.candidateChange.emit(this.candidate)
    this.visible = false

  }

}
