import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { UserAvatarComponent } from '../../components/user-avatar/user-avatar.component';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonicModule, UserAvatarComponent],
})
export class RegisterPage {}
