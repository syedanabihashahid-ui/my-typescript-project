import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './my-component'; // Ensure this matches your class name
import { MyService } from '../my-service';      // Path fixed to go up one level

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, FormsModule],
      providers: [MyService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should add a task to the list', () => {
    component.newTask = 'Test Jasmine Task';
    component.addTask();
    
    // Fixed: added ': any' and changed to .toBe(true)
    const isAdded = component.tasks.some((t: any) => t.title === 'Test Jasmine Task');
    expect(isAdded).toBe(true);
  });
});