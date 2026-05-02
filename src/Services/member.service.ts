import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Models/Member';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  constructor(private httpClient: HttpClient) { }

  GetAllMembers(): Observable<Member[]> { //Observable c'est un type de retour qui représente une valeur qui peut être disponible maintenant ou dans le futur, ou jamais. C'est utilisé pour gérer les opérations asynchrones, comme les requêtes HTTP. Ici, on dit que cette méthode va retourner un Observable qui émettra un tableau de Member lorsque la requête HTTP sera terminée.
    //generer une requete http
    return this.httpClient.get<Member[]>('http://localhost:3000/members'); //le type de retour est un tableau de Member

  }
  addMember(member: Member): Observable<void> {
    return this.httpClient.post<void>('http://localhost:3000/members', member); //void maaneha j'attend rien en retour, mch lezem l backend yraja3li 7aja
  }

  deleteMember(id: string): Observable<void> {
    return this.httpClient.delete<void>(`http://localhost:3000/members/${id}`);
  }

  GetMemberById(id: string): Observable<Member> {
    return this.httpClient.get<Member>(`http://localhost:3000/members/${id}`);
  }

  updateMember(id: string, member: Member): Observable<void> {
    return this.httpClient.put<void>(`http://localhost:3000/members/${id}`, member); //hedhi put
  }

  updateMember2(id: string, type: string): Observable<void> {
    return this.httpClient.patch<void>(`http://localhost:3000/members/${id}`, {Type: type}); //hedhi patch, patch bech ybadel ghir le champ eli 3titou, put bech ybadel kol les champs, si tu veux mettre à jour un membre et que tu utilises put, tu dois envoyer tous les champs du membre, même ceux qui ne sont pas modifiés, sinon ils seront supprimés, avec patch tu peux envoyer seulement les champs que tu veux modifier
  }
}
