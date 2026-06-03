import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GoogleTranslateService {

  constructor() {
    
   }

  // loadScript() {
  //   console.log("Load Google Translator @ @");
  //   const script = document.createElement('script');
  //   script.type = 'text/javascript';
  //   script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  //   document.body.appendChild(script);
  // }

  // loadScript() {
  //   console.log("Load Google Translator @ @");
    
  //   // Check if a script with the same source URL already exists
  //   const existingScript = document.querySelector('script[src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"]');
    
  //   // If an existing script is found, remove it
  //   if (existingScript) {
  //     existingScript.remove();
  //   }
    
  //   // Create a new script element
  //   const script = document.createElement('script');
  //   script.type = 'text/javascript';
  //   script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    
  //   // Append the new script element to the document body
  //   document.body.appendChild(script);
  // }


  // loadScript() {
  //   console.log("Load Google Translator @ @");
  
  //   const existingContainer = document.getElementById("google_translate_element");
  //   if (existingContainer) {
  //     existingContainer.remove(); // Remove the existing container
  //   }
  
  //   const existingScript = document.querySelector('script[src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"]');
  //   if (existingScript) {
  //     existingScript.remove(); // Remove the existing script
  //   }
  
  //   const container = document.createElement("div");
  //   container.id = "google_translate_element";
  //   container.classList.add("d-flex");
  //   document.body.appendChild(container);
  
  //   const script = document.createElement('script');
  //   script.type = 'text/javascript';
  //   script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  //   document.body.appendChild(script);
  // }

  loadScript() {
    console.log("Load Google Translator @ @");
  
    const parentContainer = document.getElementById("google_translate_element_container");
    const existingContainer = document.getElementById("google_translate_element1");
    
    if (existingContainer) {
      existingContainer.remove(); // Remove the existing container
    }
  
    const script = document.querySelector('script[src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"]');
    
    if (script) {
      script.remove(); // Remove the existing script
    }
  
    const container = document.createElement("div");
    container.id = "google_translate_element1";
    container.classList.add("d-flex");
    if(parentContainer)
    parentContainer.appendChild(container);
  
    const newScript = document.createElement('script');
    newScript.type = 'text/javascript';
    newScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(newScript);
  }
  
  
  

}
