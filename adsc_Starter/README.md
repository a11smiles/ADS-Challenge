# Scenario Starter Project
This is the _starter_ project for scenario development.  

**NOTE:** This page and its contents are the same as the _mod_Starter_ project as the contents are applicable to both.

## Introduction 
Scenarios are comprised of smaller modules and leverage those modules to tell a larger story.  While each module is part of that story, modules should be constructed in a format that allows them to "stand alone" and not depend on other modules.  In so doing, modules should have the ability for reutilization by any other scenario.

## Directory Structure
There are two supported directory structures. The structure you use will determine how your content is built. Those structures are covered in the following sections. Only one structure type is supported per repository.  You cannot use the single-file _and_ multi-file structures in a single repository together.  However, you may include multiple repositories for your content; and, the structure in each repository may be different.

_**NOTE:** The_ single-file _content structure is used in this project but can be replaced with the_ multi-file _structure should you choose.)_

### Single-File Content
Single-file content is content that exists in a single file.  This structure allows the content creator/write to keep all content in one file rather than managing the content across multiple files. The following directory structure should be used.

```bash
.
+-- artifacts
+-- content
|   +-- media
|   +-- attendee.md
|   +-- facilitator.md
+-- build.yml
+-- README.md
```

In this structure, there are two content files - `attendee.md` and `facilitator.md`.  These two files contain the content for their respective audiences.  Any content from additional repositories (covered [below](#build-configuration)) will be inserted in the specified [placeholder](#content). The remaining folders and files are covered [below](#project-folders).

### Multi-File Content
The multi-file structure supports content stored in multiple files.  Multiple files can be used to simplify management and increase clarity. The following directory structure should be used.

```bash
.
+-- artifacts
+-- content
|   +-- attendee
|       +-- media
|       +-- 00_Intro.md
|       +-- 01_Section-1.md
|       +-- 02_This-is-the-second-section.md
|       +-- 03_Third-page.md
|   +-- facilitator
|       +-- media
|       +-- 00_Intro.md
|       +-- 01_Section-1.md
|       +-- 02_This-is-the-second-section.md
|       +-- 03_Third-page.md
+-- build.yml
+-- README.md
```
As you can see, each section is separated into its own page.  Each page begins with a number followed by an underscore (`_`). This number sets the order in which the section is added to the content.

The title of the file will be converted to the title of the section in the final document.  The title will be rendered as "sentence-case" in accordance with Microsoft's guidelines.  The number and underscore will be removed; and, the dashes (`-`) will be replaced with spaces.

### Project Folders
With the exception of the above naming conventions in the single- and multi-file formats, the remaining folders and files should be adhered to.

**/artifacts** -  
Contains _source_ files for any distributable media included with the content.  These are files that can be changed as the content changes, but are _published_ as another format when distributed.  Source files could include, but are not limited to Photoshop documents (.psd), Visio diagrams (.vsxd), etc.  

**/content/media** -  
This folder contains the converted, _distributable_ versions of any of the artifacts.  For Photoshop documents, this could be .jpg, .png, .svg; for Visio, this would be .pdf.  This media can be referenced directly by the markdown source.

To include images in-line with the documentation, use the following syntax:
```markdown
![alt text](media/myImage.jpg)
```

PDF's will be published _as-is_ along with the compiled output of your documentation (e.g. copied to the output folder).

_NOTE: In the multi-file structure, attendees and facilitators can have different versions of the same image.  However, in the single-file structure, all media is stored in a single folder. In order for attendees and facilitators to have different versions of the image, you'll need to: 1) give the images two different names; or, 2) create separate subdirectories in the media folder.  Either way, you'll need to reference the file(s) accordingly in your markdown._ 

**/build.yml** -  
The build configuration file.  This file describes the content along with directing how the content is built. The file's contents will be discussed in details below.

**/README.md** -  
This file. You may keep this file for reference, update the contents per your requirements or delete it as it's not used in the build process.

## Attendee
Whether you use the single- or multi-file structure, the included content is _intended_ for attendees.  As you can see from both directory structures, there's essentially no difference between attendee or facilitator files/folders.  However, having two files/folders provides the flexibility of creating content for both audiences.

Neither the `attendee` folder nor `attendee.md` file is required.  However, only one is allowed to resist in a repository.

## Facilitator
Whether you use the single- or multi-file structure, the included content is _intended_ for facilitators.  As you can see from both directory structures, there's essentially no difference between attendee or facilitator files/folders.  However, having two files/folders provides the flexibility of creating content for both audiences.

Neither the `facilitator` folder nor `facilitator.md` file is required.  However, only one is allowed to resist in a repository.

The output of built content for facilitators has _(facilitator)_ appended to filename.

## Templatization and Placeholders
Content files support placeholders as defined by the [build configuration](#build-configuration) file.  The build configuration file, as explained below, contains a mixture of _reserved_ words along with custom-defined variables.  

Placeholders follow object notation enclosed in curly brackets.  The object notation references variables and reserved words in the build configuration. As an example, assume the build configuration file's contents contained the following fragment:
```yaml
version:
  1.0.0
variables: [
  en-us: {
    snack: fries
  },
  en-uk: {
    snack: chips
  },
  invariant: {
    snack: cookies,
    name: {
      first: John
    }
  }
]
```
The above variables as referenced and their resulting output is as follows:   
`{{version}}` --> 1.0.0  
`{{snack}}` --> fries (_or 'chips' if targeting 'en-uk' culture_)  
`{{name.first}}` --> John

As you can see, the configuration supports culturalization for content that requires specificity in that area.  If variables have an invariant culture (e.g. the same regardless of a specific culture) such as someone's name, then that content can be listed within the _invariant_ object.

Any reserved word or variable may be inserted into the document.  Additionally, reserved words and variables can be overwritten by referenced content and it only _scoped to that child's content_.  For example, if a build configuration identifies a variable `name.first: John` and an included content repository identifies its own instance of the variable as `name.first: Jane`, then, _John_ would be substituted for the placeholder `{{name.first}}` in all the _parent_ content and _Jane_ would be substituted in the referenced (e.g. _child_) content.  

### {{content}}
The `{{content}}` placeholder specifies _where_ to insert any referenced (e.g. additional repositories) child content.

## Build Configuration
The build configuration file (`build.yml`) is a _yaml_-formatted file.  Each item in the file, along with any child element, follows a nesting structure of two (2) spaces. The structure allows for single objects or an array of objects.  Consider the following:
```yaml
grandparent: {
  name: John,
  children: [
    child: {
      name: "Son 1",
      children: [
        child: {
          name: "Grandson 1"
        },
        child: {
          name: "Granddaughter 1"
        },
        child: {
          name: "Granddaughter 2"
        }
      ]
    }
  ]
}
```
The main object is `grandparent`.  `grandparent` has a single child object, whose name is _John_.  _John_ has three (3) child objects with their own names.

### Reserved Words
The build configuration file has the following reserved words defined and their corresponding data type.

**title**: _string_ <span style="display:inline-block;padding-left:20px;color:gray;">{{title}}</span>  
The main title of the document.

**version**: _string_ <span style="display:inline-block;padding-left:20px;color:gray;">{{version}}</span>  
The version of the document.

**purpose**: _string_ <span style="display:inline-block;padding-left:20px;color:gray;">{{purpose}}</span>  
The purpose or abstract of the content.  This provides a brief summary of the content's objectives.

**config**: _object_  <span style="display:inline-block;padding-left:20px;color:gray;">{{config}}</span>  
<span style="display:inline-block;color:gray;font-style:italic;">see below</span>

### Config
The `config` object contains a specific configuration for the content. It has the following child objects:  

**options**: _Array&lt;object&gt;_  
<span style="display:inline-block;color:gray;font-style:italic;">see below</span>

**variables**: _Array&lt;object&gt;_  
<span style="display:inline-block;color:gray;font-style:italic;">see below</span>

### Options
The `options` object has the following child objects:  

**subtitle**: _string_  <span style="display:inline-block;padding-left:20px;color:gray;">{{config.options.subtitle}}</span>  
A subtitle can be used, if needed.

**requireServices**: _boolean_ <span style="display:inline-block;padding-left:20px;color:gray;">{{config.options.requireServices}}</span>  
Requires that the _services_ option contains a list of services that correspond to the Azure Health Report Services Level 2. This option only requires _child_ content to contain a list of services and doesn't apply to the content in this repository or any parent or sibbling repository.

**services**: _Array&lt;string&gt;_ <span style="display:inline-block;padding-left:20px;color:gray;">{{config.options.services}}</span>  
An array of services that correspond to the Azure Health report Services Level 2.  Any services listed in this array much match the available services _exactly_ and cannot contain additional services.

**build**: _Array&lt;object&gt;_  <span style="display:inline-block;padding-left:20px;color:gray;">{{config.options.build}}</span>  
<span style="display:inline-block;color:gray;font-style:italic;">see below</span>

### Build
The `build` object identifies additional repositories for content and the order in which to add that content.  The order specified in this array is the order in which the content is inserted.

**url**: _string_  
The URL of the `git` repository from which to download additional content.  This should be the full URL.

**version**: _string_   
The version of the content you wish to download.  Each version of the content should be on it's own branch.  The branch should be named the same as the version.

### Variables
The `variables` object contains a list of additional variables that you may define for your content.  Those variables must be defined within a culture-specific object.  If the variable is independent of culture, it must be defined within an `invariant` object.  See the example under [Templatization and Placeholders](#templatization-and-placeholders) above.

Any variable provided may simply be referenced as: <span style="display:inline-block;padding-left:20px;color:gray;">{{variable}}</span>

In the case of the following configuration:
```yaml
variables: [
  en-us: {
    snack: fries
  },
  en-uk: {
    snack: chips
  },
  invariant: {
    snack: cookies,
    name: {
      first: John
    }
  }
]
```

Accessing `snack` would be done with the placeholder <span style="display:inline-block;color:gray;">{{snack}}</span>.  Depending on the targeted culture, 'fries' (en-us), 'chips' (en-uk), or 'cookies' (invariant) would be substituted.

Inserting `John` can be accomplished with the placeholder <span style="display:inline-block;color:gray;">{{name.first}}</span>.

## Clean Up
Throughout these starter packages, you may find files named `.gitkeep`.  These files are to ensure that empty directories (e.g. `/artifacts`) are checked in to the repository with the starter packages.

Upon creating your content, if these directories are not needed, you may delete the folder and the `.gitkeep` file. 

The only **required** folders and files are:

* the `/content` folder and the content files, whether you follow the single- or multi-file format  
_(NOTE: the `media` subfolders are not required unless you have media to include in/with your content)_

* the `/build.yml` configuration file

## Warrany and Help
The build tool is a resource provided to you without any expressed or implied warranty.  Use at your own discretion.

Any assistance with the above or feature requests can be forwarded to [Joshua.Davis@microsoft.com](mailto://joshua.davis@microsoft.com).