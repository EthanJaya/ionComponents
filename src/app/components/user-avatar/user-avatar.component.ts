import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-user-avatar',
  standalone: true,
  imports: [IonicModule],
  templateUrl: './user-avatar.component.html',
  styleUrls: ['./user-avatar.component.scss'],
})
export class UserAvatarComponent {
  @Input() name = 'Usuario';
  @Input() img = 'https://i.pravatar.cc/150?img=8';
}
