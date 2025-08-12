# Portfolio Dashboard

A comprehensive Angular-based dashboard for managing portfolio content with full CRUD operations.

## Features

- **Landing Page Management**: Manage your name, title, and tagline
- **About Me Management**: Update profile image and information with file upload support
- **Education Management**: Manage educational background with year selection
- **Projects Management**: Add/edit projects with image uploads and technology tags
- **Contact Messages**: View and manage contact form submissions
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Instant feedback on all operations

## Prerequisites

- Node.js (v16 or higher)
- Angular CLI (v20 or higher)
- Backend server running on port 8000

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200`

## Backend Requirements

The dashboard expects a backend server running on `http://localhost:8000` with the following endpoints:

### Landing Page
- `GET /portfolio/landing/get` - Retrieve landing page data
- `POST /portfolio/landing/add` - Add new landing page data
- `PUT /portfolio/landing/update/:id` - Update landing page data
- `DELETE /portfolio/landing/delete/:id` - Delete landing page data

### About Me
- `GET /portfolio/aboutme/get` - Retrieve about me data
- `POST /portfolio/aboutme/add` - Add new about me data (with image upload)
- `PUT /portfolio/aboutme/update/:id` - Update about me data (with image upload)
- `DELETE /portfolio/aboutme/delete/:id` - Delete about me data

### Education
- `GET /portfolio/education/get` - Retrieve education data
- `POST /portfolio/education/add` - Add new education entry
- `PUT /portfolio/education/update/:id` - Update education entry
- `DELETE /portfolio/education/delete/:id` - Delete education entry

### Projects
- `GET /portfolio/projects/get` - Retrieve projects data
- `POST /portfolio/projects/add` - Add new project (with image upload)
- `PUT /portfolio/projects/update/:id` - Update project (with image upload)
- `DELETE /portfolio/projects/delete/:id` - Delete project

### Contact
- `POST /portfolio/contact/add` - Submit contact form (frontend only)

## Usage

### Dashboard Navigation
The main dashboard provides easy access to all management sections through intuitive navigation cards.

### Adding Content
1. Navigate to the desired section
2. Fill out the form with required information
3. For sections with images, select an image file
4. Click "Add" to create new content

### Editing Content
1. Click the "Edit" button on any existing item
2. Modify the information in the form
3. Click "Update" to save changes

### Deleting Content
1. Click the "Delete" button on any item
2. Confirm the deletion in the popup dialog

### File Uploads
- **About Me**: Supports profile image uploads
- **Projects**: Supports project image uploads
- Images are previewed before submission
- File validation ensures only image files are accepted

### Technology Tags (Projects)
- Add multiple technologies for each project
- Technologies are displayed as chips
- Easy removal of individual technologies

## Project Structure

```
frontend/src/app/
├── dashboard/
│   ├── dashboard.component.*          # Main dashboard
│   ├── landing/
│   │   └── landing.component.*       # Landing page management
│   ├── about-me/
│   │   └── about-me.component.*      # About me management
│   ├── education/
│   │   └── education.component.*     # Education management
│   ├── projects/
│   │   └── projects.component.*      # Projects management
│   └── contact/
│       └── contact.component.*       # Contact messages
├── services/
│   └── api.service.ts                # HTTP API service
├── models/
│   └── models.ts                     # TypeScript interfaces
└── app.routes.ts                     # Application routing
```

## API Service

The `ApiService` provides a centralized way to interact with the backend:

- **GET requests**: Retrieve data from endpoints
- **POST requests**: Create new data
- **PUT requests**: Update existing data
- **DELETE requests**: Remove data
- **File uploads**: Handle multipart form data for images

## Styling

The dashboard uses a modern, responsive design with:
- CSS Grid and Flexbox layouts
- Smooth transitions and hover effects
- Mobile-first responsive design
- Consistent color scheme and typography
- Card-based UI components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure your backend server is running on port 8000
   - Check that CORS is properly configured

2. **Image Upload Issues**
   - Verify file size limits on the backend
   - Ensure proper file type validation

3. **Form Validation Errors**
   - Check that all required fields are filled
   - Verify data format (e.g., valid email addresses)

### Development

For development and debugging:
- Use browser developer tools to inspect network requests
- Check the browser console for error messages
- Verify API responses in the Network tab

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
