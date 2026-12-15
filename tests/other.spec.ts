import playwright, { request, test } from "@playwright/test";
import RadioButton from "../pages_testcases/radio.ts";
import HandleAlert from "../pages_testcases/alert.ts";
import Download from "../pages_testcases/download.ts";
import Upload from "../pages_testcases/upload.ts";
import Frames from "../pages_testcases/frame.ts";
import MultiWindows from "../pages_testcases/multi-windows.ts";
import DatePicker from "../pages_testcases/date-picker.ts";
import UsersAPI from "../pages_testcases/api-test.ts";
import CreateUser from "../pages_testcases/post-test.ts";
import ModifyUser from "../pages_testcases/put-test.ts";

let radioButton: RadioButton;
let handlealert: HandleAlert;
let download: Download;
let upload: Upload;
let frames: Frames;
let multiWindows: MultiWindows;
let dropDownObj: MultiWindows;
let promptAlertObj: MultiWindows;
let homePageObj: MultiWindows;
let datePicker: DatePicker;
let usersAPI: UsersAPI;
let createUser: CreateUser;
let modifyUser: ModifyUser;

test.skip();
test.beforeEach('Radio Alert', async ({ page }) => {
    // await page.goto("https://letcode.in/window");
    // await page.goto("https://demoqa.com/date-picker");
    // await page.goto("https://demoqa.com/upload-download");
    await page.goto("https://jsonplaceholder.typicode.com/posts");
    await page.waitForLoadState('load');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle');

})

test.skip("Using Radio Button", async ({ page }) => {
    radioButton = new RadioButton(page);
    await radioButton.UsingRadioButton();

})

test('Hanlding Alert', async ({ page }) => {
    test.setTimeout(20_000);

    handlealert = new HandleAlert(page);

    // await handlealert.handleSimpleAlert();
    // await handlealert.confirmHandler();
    await handlealert.promptAlertHandler();
})

test('Download File', async ({ page }) => {
    download = new Download(page);
    await download.clickDownloadLink();
})

test('Upload File', async ({ page }) => {
    upload = new Upload(page);
    await upload.clickUploadLink();
})

test('Frame and Nested Frame', async ({ page }) => {
    frames = new Frames(page);
    await frames.frameFunctionality();
})

test('Multiple Windows Handling', async ({ page }) => {
    await page.waitForLoadState('load');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle');

    multiWindows = new MultiWindows(page);
    
    const pages = await multiWindows.multipleWindowsSwitch();

    dropDownObj = new MultiWindows(pages.dropdownpage);
    await dropDownObj.selectDropdownPage();
    await page.screenshot({path: 'Dropdownselect.png'});

    promptAlertObj = new MultiWindows(pages.alertpage);
    await promptAlertObj.ClickPromptAlert();
    await page.screenshot({path: 'PromptAlert.png', fullPage: true});

    homePageObj = new MultiWindows(pages.homepage);
    await homePageObj.clickHomePage();
    await page.screenshot({path: 'HomePage.png'});

    // const { homepage, alertpage, dropdownpage } = await multiWindows.multipleWindowsSwitch();
    
    // await dropdownpage.bringToFront();
    // await multiWindows.selectDropdownPage();
   
    // await alertpage.bringToFront();
    // await multiWindows.ClickPromptAlert();
   
    // await homepage.bringToFront();
    // await multiWindows.clickHomePage();
  
});

test('Select Date and Time', async({page})=>{
    datePicker = new DatePicker(page);
    await datePicker.selectDateAndTime();
    await page.waitForTimeout(2000);
    await page.screenshot({path: 'D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/Bikelight/DateandTime.png'});
})

test("Get API", async({request})=>{
    usersAPI = new UsersAPI(request);
    await usersAPI.getUsersAPI();

})

const createuser = 
    {
    "userId": 13,
    "id": 201,
    "title": "Sample Title 1",
    "body": "Sample Body 1"
  }

test("POST API Test", async({request})=>{
    createUser = new CreateUser(request);
    await createUser.postUsersAPI(createuser);
})

test("PUT API Test", async({request})=>{
    modifyUser = new ModifyUser(request);
    await modifyUser.putUsersAPI(createuser);
})
