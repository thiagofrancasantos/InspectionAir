import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { InpectionService } from '../../services/inpection.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-forms-data',
  imports: [
    NavbarComponent,
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './forms-data.component.html',
  styleUrl: './forms-data.component.scss'
})
export class FormsDataComponent {

  successMessage: string | null = null;

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private inspectionService: InpectionService,
    private router: Router
  ) {
    this.form = this.fb.group({
      tagEquipamento: ['', Validators.required],
      tipo: ['', Validators.required],
      localizacao: ['', Validators.required],
      // capacidade: ['', Validators.required],
      dataManutencao: ['', Validators.required],
      dataProximaManutencao: ['', Validators.required],
      responsavel: ['', Validators.required],
      statusEquipamento: ['', Validators.required],
      tipoManutencao: ['', Validators.required],
      observacoes: ['', Validators.required]
    })
  }


  onSubmit() {
    this.form.markAllAsTouched();

    if (this.form.invalid) return;

    const { tagEquipamento,
      tipo,
      localizacao,
      // capacidade,
      dataManutencao,
      dataProximaManutencao,
      responsavel,
      statusEquipamento,
      tipoManutencao,
      observacoes } = this.form.value;

    console.log(this.form.value);

    this.inspectionService.saveData({
      tagEquipamento: tagEquipamento!,
      tipo: tipo!,
      localizacao: localizacao!,
      // capacidade: capacidade!,
      dataManutencao: new Date(dataManutencao!),
      dataProximaManutencao: new Date(dataProximaManutencao!),
      responsavel: responsavel!,
      statusEquipamento: statusEquipamento!,
      tipoManutencao: tipoManutencao!,
      observacoes: observacoes!
    }).subscribe({
      next: (message) => {

        console.log('Status Cadastro de manutencao: ', message);

        // mensagem sucesso
        this.successMessage = 'Inspeção cadastrada com sucesso!';

        // limpa formulário
        this.form.reset();

        // remove validações visuais
        this.form.markAsUntouched();

        // volta pra home depois de 2 segundos
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 2000);

      },
      error: (err) => {
        console.log(err);
      }
    })

  }

}
