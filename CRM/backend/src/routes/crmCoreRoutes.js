const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/authMiddleware');
const { enquiryController, followUpController, callController, meetingController, noteController, activityController } = require('../controllers/crmCoreController');
const crmLeadClient = require('../controllers/crmLeadClientController');
const crmTask = require('../controllers/crmTaskController');
const crmProject = require('../controllers/crmProjectController');
const crmDigitalMarketing = require('../controllers/crmDigitalMarketingController');
const crmEntityTab = require('../controllers/crmEntityTabController');

router.use(authenticate);

// Leads + Clients (SQL source of truth — company / branch / sub-branch scoped)
router.get('/leads', crmLeadClient.listLeads);
router.get('/leads/:id', crmLeadClient.getLead);
router.post('/leads', crmLeadClient.upsertLead);
router.put('/leads/:id', crmLeadClient.upsertLead);
router.delete('/leads/:id', crmLeadClient.deleteLead);

router.get('/clients', crmLeadClient.listClients);
router.get('/clients/:id', crmLeadClient.getClient);
router.post('/clients', crmLeadClient.upsertClient);
router.put('/clients/:id', crmLeadClient.upsertClient);
router.delete('/clients/:id', crmLeadClient.deleteClient);

// Tasks (SQL source of truth — no app_data)
router.get('/tasks', crmTask.listTasks);
router.get('/tasks/:id', crmTask.getTask);
router.post('/tasks', crmTask.upsertTask);
router.put('/tasks/:id', crmTask.upsertTask);
router.delete('/tasks/:id', crmTask.deleteTask);

// Projects (SQL source of truth — no app_data)
router.get('/projects', crmProject.listProjects);
router.get('/projects/:id', crmProject.getProject);
router.post('/projects', crmProject.upsertProject);
router.put('/projects/:id', crmProject.upsertProject);
router.delete('/projects/:id', crmProject.deleteProject);

// Digital Marketing (SQL source of truth — mirrors projects)
router.get('/digital-marketing', crmDigitalMarketing.listCampaigns);
router.get('/digital-marketing/:id', crmDigitalMarketing.getCampaign);
router.post('/digital-marketing', crmDigitalMarketing.upsertCampaign);
router.put('/digital-marketing/:id', crmDigitalMarketing.upsertCampaign);
router.delete('/digital-marketing/:id', crmDigitalMarketing.deleteCampaign);

// Entity detail tabs (notes / comments / timesheets / expenses / milestones / tasks-by-entity)
function mountEntityCrud(path, handlers) {
  router.get(`/${path}`, handlers.list);
  router.get(`/${path}/:id`, handlers.get);
  router.post(`/${path}`, handlers.create);
  router.put(`/${path}/:id`, handlers.update);
  router.delete(`/${path}/:id`, handlers.remove);
}
mountEntityCrud('entity-notes', crmEntityTab.notes);
mountEntityCrud('entity-comments', crmEntityTab.comments);
mountEntityCrud('entity-timesheets', crmEntityTab.timesheets);
mountEntityCrud('entity-expenses', crmEntityTab.expenses);
mountEntityCrud('entity-milestones', crmEntityTab.milestones);

router.get('/entity-tasks', crmEntityTab.listTasks);
router.post('/entity-tasks', crmEntityTab.createTask);
router.put('/entity-tasks/:id', crmEntityTab.updateTask);
router.delete('/entity-tasks/:id', crmEntityTab.deleteTask);

// Enquiries
router.get('/enquiries', enquiryController.getAll);
router.get('/enquiries/:id', enquiryController.getById);
router.post('/enquiries', enquiryController.create);
router.put('/enquiries/:id', enquiryController.update);
router.delete('/enquiries/:id', enquiryController.delete);

// Follow-ups
router.get('/follow-ups', followUpController.getAll);
router.get('/follow-ups/:id', followUpController.getById);
router.post('/follow-ups', followUpController.create);
router.put('/follow-ups/:id', followUpController.update);
router.delete('/follow-ups/:id', followUpController.delete);

// Calls
router.get('/calls', callController.getAll);
router.post('/calls', callController.create);
router.delete('/calls/:id', callController.delete);

// Meetings
router.get('/meetings', meetingController.getAll);
router.get('/meetings/:id', meetingController.getById);
router.post('/meetings', meetingController.create);
router.put('/meetings/:id', meetingController.update);
router.delete('/meetings/:id', meetingController.delete);

// Notes
router.get('/notes/:module_type/:module_id', noteController.getByModule);
router.post('/notes', noteController.create);
router.put('/notes/:id', noteController.update);
router.delete('/notes/:id', noteController.delete);

// Activity Timeline
router.get('/activities', activityController.getAll);
router.get('/activities/:module_type/:module_id', activityController.getByModule);
router.post('/activities', activityController.create);

module.exports = router;
