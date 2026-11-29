import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { TextIconComponent } from './components/text.icon.component/text.icon.component';
import { ButtonOnlyTextComponent } from '../../../button.only.text.component/button.only.text.component';
import { CardLoadingComponent } from '../../../card.loading.component/card.loading.component';
import { PageLoadingService } from '../../../card.loading.component/service/page.loading.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FloatingInformationService } from '../../../floating.information.message.component/floating.information.service';
import { MenuApiRequestService } from '../../services/menu.api.request.service';

@Component({
  selector: 'app-delete-account-dialog-component',
  imports: [TextIconComponent, ButtonOnlyTextComponent, CardLoadingComponent, ReactiveFormsModule],
  templateUrl: './delete.account.dialog.component.html',
  styleUrl: './delete.account.dialog.component.css',
})
export class DeleteAccountDialogComponent {
  private pageLoadingService = inject(PageLoadingService);
  private floatingMessageService = inject(FloatingInformationService);
  private menuApiRequestService = inject(MenuApiRequestService)
  

  @Output() emitClickButtonDelete = new EventEmitter<void>;

  protected  formDelete: FormGroup = new FormGroup({
    confirm: new FormControl('', [Validators.required])
  });

  protected cardSelected = signal<"deleteAccount" | "loading">("deleteAccount");

  protected dataCoponentTextIcon: {title: string, iconImg: string} [] = [
    {
      title: "Sua conta e seu perfil",
      iconImg: "https://img.icons8.com/?size=100&id=98957&format=png&color=737373"
    },
    {
      title: "Sua lista de favoritos",
      iconImg: "https://img.icons8.com/?size=100&id=60003&format=png&color=737373"
    },
    {
      title: "Acesso ao catálogo de filmes e séries",
      iconImg: "https://img.icons8.com/?size=100&id=102101&format=png&color=737373"
    }
  ]

  protected dataButtons: {text: string, backgroundColor: string,textColor: string, type: string, isDisable: boolean}[] = [
    { 
      text: "cancelar",
      backgroundColor: "bg-zinc-600",
      textColor: "text-white",
      type: "button",
      isDisable: false
    },
    { 
      text: "deletar",
      backgroundColor: "bg-red-500",
      textColor: "text-black",
      type: "submit",
      isDisable: this.formDelete.valid
    }
  ]


  //Metodos
  clearTimeout: any = "";

  protected deleteAccount(): void {
    clearTimeout(this.clearTimeout)
   
    this.cardSelected.set("loading")
    this.pageLoadingService.updateMessage("Deletando Conta...", "Aguarde um momento, enquanto deletamos sua conta...");
    
    const textConfirmation = this.formDelete.value.confirm;

    if(textConfirmation == null || textConfirmation.toLocaleLowerCase() != 'deletar'){
      
      this.clearTimeout = setTimeout(() => {
        this.cardSelected.set("deleteAccount");
        this.floatingMessageService.updateDataMessage("Conta não Deletada!", "Palavra de CONFIRMAÇÃO incorreta, verifique e tente novamente.", true);
      }, 2000)

    }else{
       this.menuApiRequestService.deleteUserAccount().subscribe({
        next: response => {
          //Direciona para LOGIN
          this.clearTimeout = setTimeout(() => {
            this.floatingMessageService.updateDataMessage("Conta Deletada!", "Sua conta foi deletada com sucesso.", false);
            this.pageLoadingService.updateMessage("Conta Deletada...", "Aguarde um momento, enquanto te direcionamos para pagina login...");
          }, 2000)
        },
        error: error => {
          this.clearTimeout = setTimeout(() => {
            this.cardSelected.set("deleteAccount");
            this.floatingMessageService.updateDataMessage("Conta não Deletada!", "Ocorreu um erro com servidor tente novamente mais tarde.", true);
          }, 2000)
        }
       })

    }
  }


}
