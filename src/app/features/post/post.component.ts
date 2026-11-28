import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SnackBarService } from 'src/app/services/snackBarService/snack-bar.service';
import { UuIdService } from 'src/app/services/uu-id.service';
import { postsArr } from 'src/const/postData';
import { Ipost } from 'src/models/post.model';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  @ViewChild('titleRef') titleRef !: ElementRef<HTMLInputElement>
  @ViewChild('contentRef') contentRef !: ElementRef<HTMLInputElement>

  isInEditMode: boolean = false
  edit_id !: string
  posts: Ipost[] = postsArr

  constructor(private _uuId: UuIdService, private _snackBar : SnackBarService) { }

  ngOnInit(): void {
  }

  onAddPost() {
    let newPost: Ipost = {
      id: this._uuId.fetchId(),
      title: this.titleRef.nativeElement.value,
      content: this.contentRef.nativeElement.value
    }

    this.posts.unshift(newPost)
    this.titleRef.nativeElement.value = ''
    this.contentRef.nativeElement.value = ''
      this._snackBar.snackBar("Post Added Successfully!!")


  }

  onEditPost(post: Ipost) {
    this.titleRef.nativeElement.value = post.title
    this.contentRef.nativeElement.value = post.content

    this.isInEditMode = true
    this.edit_id = post.id
  }

  onUpdatePost() {
    let updatedPost: Ipost = {
      id: this.edit_id,
      title: this.titleRef.nativeElement.value,
      content: this.contentRef.nativeElement.value
    }

    let getIndex = this.posts.findIndex(ele => ele.id === this.edit_id)
    this.posts[getIndex] = (updatedPost)
    this.titleRef.nativeElement.value = ''
    this.contentRef.nativeElement.value = ''

    this.isInEditMode = false
    this.edit_id = ''
      this._snackBar.snackBar("Post Updated Successfully!!")

  }

  onDeletePost(deletedId: string) {
    let confirmation = confirm("Are You sure you want to delete this post!")
    if (confirmation) {
      let getIndex = this.posts.findIndex(ele => ele.id === deletedId)
      this.posts.splice(getIndex, 1)
      this._snackBar.snackBar("Post Deleted Successfully!!")
    }
  }

}
