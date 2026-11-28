import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SnackBarService } from 'src/app/services/snackBarService/snack-bar.service';
import { UuIdService } from 'src/app/services/uu-id.service';
import { studentsArr } from 'src/const/studentData';
import { Istudent } from 'src/models/student.model';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  @ViewChild('sNameRef') sNameRef !: ElementRef<HTMLInputElement>
  @ViewChild('courseRef') courseRef !: ElementRef<HTMLInputElement>
  @ViewChild('feesRef') feesRef !: ElementRef<HTMLInputElement>
  @ViewChild('degreeRef') degreeRef !: ElementRef<HTMLInputElement>
  @ViewChild('isActive') isActive !: ElementRef<HTMLInputElement>
  edit_id !: string
  isInEditMode: boolean = false
  students: Istudent[] = studentsArr

  constructor(private _uuId: UuIdService, private _snackBar: SnackBarService) { }

  ngOnInit(): void {
  }

  onAddNewStudent() {
    let newStudent: Istudent = {
      id: this._uuId.fetchId(),
      sName: this.sNameRef.nativeElement.value,
      course: this.courseRef.nativeElement.value,
      fees: +this.feesRef.nativeElement.value,
      degree: this.degreeRef.nativeElement.value,
      isActive: this.isActive.nativeElement.value === 'yes' ? true : false
    }

    this.students.unshift(newStudent)

    this.sNameRef.nativeElement.value = ''
    this.courseRef.nativeElement.value = ''
    this.feesRef.nativeElement.value = ''
    this.degreeRef.nativeElement.value = ''
    this.isActive.nativeElement.value = 'yes'

    this._snackBar.snackBar("Student Added Successfully!!!")


  }

  onEditStudent(student: Istudent) {
    this.isInEditMode = true
    this.edit_id = student.id
    this.sNameRef.nativeElement.value = student.sName
    this.courseRef.nativeElement.value = student.course
    this.feesRef.nativeElement.value = String(student.fees)
    this.degreeRef.nativeElement.value = student.degree
    this.isActive.nativeElement.value = student.isActive ? "yes" : 'no'
  }

  onUpdateStudent() {
    let updatedStudent = {
      id: this.edit_id,
      sName: this.sNameRef.nativeElement.value,
      course: this.courseRef.nativeElement.value,
      fees: +this.feesRef.nativeElement.value,
      degree: this.degreeRef.nativeElement.value,
      isActive: this.isActive.nativeElement.value === 'Yes' ? true : false

    }

    let getIndex = this.students.findIndex(ele => ele.id === this.edit_id)
    this.students[getIndex] = updatedStudent
    this._snackBar.snackBar("Student Updated Successfully!!!")


    this.edit_id = ''
    this.isInEditMode = false

    this.sNameRef.nativeElement.value = ''
    this.courseRef.nativeElement.value = ''
    this.feesRef.nativeElement.value = ''
    this.degreeRef.nativeElement.value = ''
    this.isActive.nativeElement.value = 'yes'
  }

  onDeleteStudent(deletedId: string) {
    let confirmation = confirm("Are You sure, You want to delete this student")
    if (confirmation) {
      let getIndex = this.students.findIndex(ele => ele.id === deletedId)
      this.students.splice(getIndex, 1)
      this._snackBar.snackBar("Student Delete Successfully!!!")
    }
  }



}
