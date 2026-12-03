--Partie5:peuplement de la base

INSERT INTO utilisateur(nomutilisateur,motdepasse)
VALUES ('employe1','emp1');
INSERT INTO utilisateur(nomutilisateur,motdepasse)
VALUES ('employe2','emp2');
INSERT INTO utilisateur(nomutilisateur,motdepasse)
VALUES ('employe3','emp3');

INSERT INTO "session"(utilisateur_idutilisateur)
VALUES(SELECT idutilisateur from utilisateur where nomutilisateur='employe2');
INSERT INTO "session"(utilisateur_idutilisateur)
VALUES(SELECT idutilisateur from utilisateur where nomutilisateur='employe3');
INSERT INTO "session"(utilisateur_idutilisateur)
VALUES(SELECT idutilisateur from utilisateur where nomutilisateur='employe1');

INSERT INTO role(nomrole, utilisateur_idutilisateur)
VALUES('RoleBoss',(SELECT idutilisateur from utilisateur where nomutilisateur='employe1'));
INSERT INTO role(nomrole, utilisateur_idutilisateur)
VALUES('RoleResponsable1',(SELECT idutilisateur from utilisateur where nomutilisateur='employe2'));
INSERT INTO role(nomrole, utilisateur_idutilisateur)
VALUES('RoleEmploye1',(SELECT idutilisateur from utilisateur where nomutilisateur='employe3'));

INSERT INTO droit(role_idrole)
VALUES (SELECT idrole from role where nomrole='RoleBoss');
INSERT INTO droit(role_idrole)
VALUES (SELECT idrole from role where nomrole='RoleResponsable1');
INSERT INTO droit(role_idrole)
VALUES (SELECT idrole from role where nomrole='RoleEmploye1');


INSERT INTO ADRESSE(numerodebatiment, nomderue, codepostale)
VALUES (250, 'Rue de bois_de_boulogne', 'ABC 123');
INSERT INTO ADRESSE(numerodebatiment, nomderue, codepostale)
VALUES (240, 'Rue de bois_de_boulogne', 'BCD 234');
INSERT INTO ADRESSE(numerodebatiment, nomderue, codepostale)
VALUES (230, 'Rue de bois_de_boulogne', 'CDE 345');

INSERT INTO status(nom)
VALUES('actif');
INSERT INTO status(nom)
VALUES('suspendu');
INSERT INTO status(nom)
VALUES('inactif');


INSERT INTO membre(nom,prenom,numerotelephone,adressecourriel,dateabonnement,status_idstatus,adresse_idadresse)
VALUES('A','membre1','514-123-1234','membre1@exemple.com','2025-06-12',
(SELECT idstatus from status where nom='actif'),(SELECT idadresse from adresse where numerodebatiment=250));

INSERT INTO membre(nom,prenom,numerotelephone,adressecourriel,dateabonnement,status_idstatus,adresse_idadresse)
VALUES('B','membre2','514-123-1234','membre2@exemple.com','2025-08-12',
(SELECT idstatus from status where nom='suspendu'),(SELECT idadresse from adresse where numerodebatiment=240));

INSERT INTO membre(nom,prenom,numerotelephone,adressecourriel,dateabonnement,status_idstatus,adresse_idadresse)
VALUES('C','membre3','514-123-1234','membre2@exemple.com','2021-08-14',
(SELECT idstatus from status where nom='inactif'),(SELECT idadresse from adresse where numerodebatiment=240));


INSERT INTO suspensions(datedebut,datefin,raison,membre_idmembre)
VALUES('2026-09-17','2026-10-07','retard de retour',(SELECT idmembre from membre where nom='B'));
INSERT INTO suspensions(datedebut,datefin,raison,membre_idmembre)
VALUES('2024-05-16',null,'retard de retour a plusieurs reprises',(SELECT idmembre from membre where nom='C'));
INSERT INTO suspensions(datedebut,datefin,raison,membre_idmembre)
VALUES('2026-04-15','2026-05-15','retard de retours',(SELECT idmembre from membre where nom='A'));

INSERT INTO genre(nom)
VALUES('Roman');
INSERT INTO genre(nom)
VALUES('Nouvelle');
INSERT INTO genre(nom)
VALUES('Receuil de poesie');

INSERT INTO maisonedition(nom)
VALUES('ME1');
INSERT INTO maisonedition(nom)
VALUES('ME2');
INSERT INTO maisonedition(nom)
VALUES('ME3');

INSERT INTO etat(nometat)
VALUES('Comme neuf');
INSERT INTO etat(nometat)
VALUES('Bon etat');
INSERT INTO etat(nometat)
VALUES('Endommage');

INSERT INTO auteur(nom)
VALUES('A1');
INSERT INTO auteur(nom)
VALUES('A2');
INSERT INTO auteur(nom)
VALUES('A3');


INSERT INTO livre(titre,datepublication,numeroisbn,description,cheminimagecouverture,estemprunte,genre_idgenre,auteur_idauteur,etat_idetat,maisonedition_idme)
VALUES('T2','1985-05-18',123456,'abcdef','/repo1/fichier2.jpng',1,(SELECT idgenre from genre where nom='Roman'),(SELECT idauteur from auteur where nom='A2'),
(Select idetat from etat where nometat='Comme neuf'),(SELECT idme from maisonedition where nom='ME2'));

INSERT INTO livre(titre,datepublication,description,cheminimagecouverture,estemprunte,genre_idgenre,auteur_idauteur,etat_idetat,maisonedition_idme)
VALUES('T1','1885-05-18','abcdef','/repo1/fichier1.jpng',0,(SELECT idgenre from genre where nom='Nouvelle'),(SELECT idauteur from auteur where nom='A1'),
(Select idetat from etat where nometat='Endommage'),(SELECT idme from maisonedition where nom='ME1'));

INSERT INTO livre(titre,datepublication,numeroisbn,description,cheminimagecouverture,estemprunte,genre_idgenre,auteur_idauteur,etat_idetat,maisonedition_idme)
VALUES('T3','1995-05-18',159487263,'abcdef','/repo1/fichier3.jpng',0,(SELECT idgenre from genre where nom='Roman'),(SELECT idauteur from auteur where nom='A3'),
(Select idetat from etat where nometat='Comme neuf'),(SELECT idme from maisonedition where nom='ME3'));



INSERT INTO emprunt(membre_idmembre,livre_idlivre,datedebut,dateretourprevue,dateretour,enretard,utilisateur_idutilisateur)
values((Select idmembre from membre where nom ='A'),(select idlivre from livre where titre='T2'),'2026-09-25','2026-10-2',null,0,(select idutilisateur from utilisateur where nomutilisateur='employe1'));

INSERT INTO emprunt(membre_idmembre,livre_idlivre,datedebut,dateretourprevue,dateretour,enretard,utilisateur_idutilisateur)
values((Select idmembre from membre where nom ='C'),(select idlivre from livre where titre='T1'),'2023-09-25','2023-10-2','2023-10-28',1,(select idutilisateur from utilisateur where nomutilisateur='employe2'));

INSERT INTO emprunt(membre_idmembre,livre_idlivre,datedebut,dateretourprevue,dateretour,enretard,utilisateur_idutilisateur)
values((Select idmembre from membre where nom ='B'),(select idlivre from livre where titre='T3'),'2026-09-02','2026-09-09','2026-09-17',1,(select idutilisateur from utilisateur where nomutilisateur='employe3'));


commit;
