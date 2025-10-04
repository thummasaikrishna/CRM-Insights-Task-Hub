import { LightningElement, wire } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import BOARD_OBJECT from '@salesforce/schema/Board__c';
import NAME_FIELD from '@salesforce/schema/Board__c.Name';
import DESCRIPTION_FIELD from '@salesforce/schema/Board__c.Description__c';
import NOOFSECTIONS_FIELD from '@salesforce/schema/Board__c.NoOfSections__c';
import saveBoard from '@salesforce/apex/BoardController.saveBoard';
import getBoards from '@salesforce/apex/BoardController.getBoards';

import {NavigationMixin}  from 'lightning/navigation';

const COLUMNS=[
    {label:'Name', fieldName:'Name'},
    {label:'Description', fieldName:'Description__c'},
    {label:'No of Sections', fieldName:'NoOfSections__c'},
    {
        type:"button",typeAttributes:
        {
            label: 'Open Board',
            name: 'openBoard',
            title: 'Open Board',
            value: 'openBoard',
        }
    }
]

export default class Boards extends NavigationMixin(LightningElement) {
    columns = COLUMNS;
    showModalPopup = false;
    objectApiName = BOARD_OBJECT;

    nameField = NAME_FIELD;
    descriptionField = DESCRIPTION_FIELD;
    noOfSectionsField = NOOFSECTIONS_FIELD;

    sections = [];

    @wire(getBoards) boards;

    newBoardClickHandler() {
        this.showModalPopup = true;
    }
    popupCloseHandler() {
        this.showModalPopup = false;
        this.sections = [];
    }

    noOfSectionsChangeHandler(event) {
        let noOfSections = parseInt(event.target.value, 10);
        this.sections = [];
        for (let i = 0; i < noOfSections; i++) {
            this.sections.push({
                id: i,
                sectionLabel: `Section ${i + 1} Title`
            });
        }
    }

    async handleSubmit(event){
    event.preventDefault();
    const fields = {...event.detail.fields};
    let sectionControls = this.template.querySelectorAll('[data-section-control]');
    let sectionList = [];
    for(let control of sectionControls){
        sectionList.push({ Name: control.value });
    }
    if(!this.validateDate(fields, sectionList)){
        return;
    }
    let result = await saveBoard({'board': fields, 'sections': sectionList});
    this.navigateToBoardRecordPage(result);

    this.popupCloseHandler();
    this.showToast('Data saved successfully');
}

    validateDate(fields,sectionList){
        let sectionCount = parseInt(fields.NoOfSections__c);
        if(!sectionCount || sectionCount < 1 || sectionCount > 10){
        this.showToast('please enter valid number of sections value between 1 to 10','Error','error');
        return false;
        }
        if(sectionList.filter(a=>a.Name=='').length > 0)
        {
            this.showToast('please enter title for every section.','Error','error');
            return false;
        }
        return true;

    }

    rowActionHandler(event){
        let boardId = event.detail.row.Id;
        const actionName = event.detail.action.name;
        if(actionName === 'openBoard'){
             this.navigateToBoardRecordPage(boardId);
        }
    }

    navigateToBoardRecordPage(boardId){
        this[NavigationMixin.Navigate]({
            type:'standard__recordPage',
            attributes:{
                recordId: boardId,
                objectApiName: 'Board__c',
                actionName: 'view'
            }
            })
    }
    showToast(message,title='success',variant='success'){
      const event = new ShowToastEvent({
        title,
        message,
        variant
      });
      this.dispatchEvent(event);
    }
}
