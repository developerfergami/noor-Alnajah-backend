import factory from '../crud/factory.js';
import { Job } from '../models/Job.js';

export default factory(Job, ['title', 'department']);
